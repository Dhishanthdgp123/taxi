const rideService = require('../services/ride.service');
const locationService = require('../services/location.service');
const Driver = require('../models/Driver.model'); // Import Driver model
const { getIO } = require('../sockets/index');

// @desc    Request a ride
// @route   POST /api/ride/request
// @access  Private (Passenger)
const requestRide = async (req, res) => {
    try {
        const { pickup_address, pickup_lat, pickup_lng, drop_address, drop_lat, drop_lng, fare, distance } = req.body;

        const ride = await rideService.createRide({
            passenger_id: req.user.id,
            pickup_address,
            pickup_lat,
            pickup_lng,
            drop_address,
            drop_lat,
            drop_lng,
            fare,
            distance
        });

        const nearbyDrivers = await locationService.getNearbyDrivers(pickup_lat, pickup_lng, 5);
        const io = getIO();

        const nearbyDriverIds = nearbyDrivers.map(d => d.id);

        // Filter for AVAILABLE and ONLINE drivers only
        const availableDrivers = await Driver.findAll({
            where: {
                id: nearbyDriverIds,
                status: 'available',
                is_online: true,
            },
            attributes: ['id'],
        });

        const availableDriverIds = availableDrivers.map(d => d.id);
        const driversToNotify = nearbyDrivers.filter(d => availableDriverIds.includes(d.id));



        // Emit to each nearby AVAILABLE driver
        driversToNotify.forEach(driver => {
            io.to(`driver_${driver.id}`).emit('new_ride_request', ride);
        });

        res.status(201).json(ride);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Accept a ride
// @route   POST /api/ride/:id/accept
// @access  Private (Driver)
const acceptRide = async (req, res) => {
    try {
        const { id } = req.params;
        const driverId = req.user.Driver ? req.user.Driver.id : null;

        if (!driverId) {
            return res.status(403).json({ message: 'User is not a driver' });
        }

        // We don't need to fetch the ride first to check status, the service handles it atomically
        // But for error specificity, we can keep simple checks or just rely on the service result.

        const updatedRide = await rideService.acceptRide(id, driverId);

        if (!updatedRide) {
            return res.status(400).json({ message: 'Ride is no longer available' });
        }

        const io = getIO();
        io.to(`passenger_${updatedRide.passenger_id}`).emit('ride_accepted', updatedRide);

        // Mark driver as busy
        await Driver.update({ status: 'busy' }, { where: { id: driverId } });

        res.json(updatedRide);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Start a ride (Verify OTP)
// @route   POST /api/ride/:id/start
// @access  Private (Driver)
const startRide = async (req, res) => {
    try {
        const { id } = req.params;
        const { otp } = req.body;
        const driverId = req.user.Driver ? req.user.Driver.id : null;

        if (!driverId) {
            return res.status(403).json({ message: 'User is not a driver' });
        }

        const ride = await rideService.startRide(id, driverId, otp);

        const io = getIO();
        io.to(`passenger_${ride.passenger_id}`).emit('ride_started', ride);

        res.json(ride);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Complete a ride
// @route   POST /api/ride/:id/complete
// @access  Private (Driver)
const completeRide = async (req, res) => {
    try {
        const { id } = req.params;
        const driverId = req.user.Driver ? req.user.Driver.id : null;

        if (!driverId) {
            return res.status(403).json({ message: 'User is not a driver' });
        }

        const ride = await rideService.completeRide(id, driverId);

        // Mark driver as available again
        await Driver.update({ status: 'available' }, { where: { id: driverId } });

        const io = getIO();
        io.to(`passenger_${ride.passenger_id}`).emit('ride_completed', ride);

        res.json(ride);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get ride history
// @route   GET /api/ride/history
// @access  Private
const getRideHistory = async (req, res) => {
    try {
        const user = req.user;
        let idToSearch = user.id;
        let role = user.role;

        if (role === 'driver') {
            if (!user.Driver) {
                return res.status(404).json({ message: 'Driver profile not found' });
            }
            idToSearch = user.Driver.id;
        }

        const rides = await rideService.getRides(idToSearch, role);
        res.json(rides);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { requestRide, acceptRide, startRide, completeRide, getRideHistory };
