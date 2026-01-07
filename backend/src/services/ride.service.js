const Ride = require('../models/Ride.model');
const otpService = require('./otp.service');

const createRide = async (rideData) => {
    return await Ride.create({
        ...rideData,
        status: 'SEARCHING',
    });
};

const getRideById = async (rideId) => {
    return await Ride.findByPk(rideId);
};

const acceptRide = async (rideId, driverId) => {
    const otp = otpService.generateOTP();

    // Atomic Update: Only update if status is still SEARCHING
    // This prevents race conditions where two drivers accept at the exact same moment
    const [updatedRows] = await Ride.update(
        {
            driver_id: driverId,
            status: 'ACCEPTED',
            otp: otp
        },
        {
            where: {
                id: rideId,
                status: 'SEARCHING'
            }
        }
    );

    if (updatedRows === 0) {
        return null; // Ride was not updated (likely taken or cancelled)
    }

    return await Ride.findByPk(rideId);
};

const startRide = async (rideId, driverId, otp) => {
    const ride = await Ride.findOne({
        where: {
            id: rideId,
            driver_id: driverId,
            status: 'ACCEPTED'
        }
    });

    if (!ride) {
        throw new Error('Ride not found or status invalid');
    }

    if (ride.otp !== otp) {
        throw new Error('Invalid OTP');
    }

    ride.status = 'STARTED';
    ride.started_at = new Date();
    await ride.save();

    return ride;
};

const completeRide = async (rideId, driverId) => {
    const ride = await Ride.findOne({
        where: {
            id: rideId,
            driver_id: driverId,
            status: 'STARTED'
        }
    });

    if (!ride) {
        throw new Error('Ride not found or status invalid');
    }

    ride.status = 'COMPLETED';
    ride.completed_at = new Date();
    await ride.save();

    return ride;
};

const getRides = async (userId, role) => {
    const whereClause = {};
    if (role === 'passenger') {
        whereClause.passenger_id = userId;
    } else if (role === 'driver') {
        // userId here is actually the User ID, we need the Driver ID
        // But usually the controller passes the specific ID.
        // Let's assume the controller resolves the correct ID (Driver.id or User.id)
        // Actually, for Driver, we store driver_id in Ride table.
        // So we need to pass the Driver ID, not User ID.
        whereClause.driver_id = userId;
    }

    return await Ride.findAll({
        where: whereClause,
        order: [['created_at', 'DESC']],
        // Include minimal details if needed, but for now raw is fine
    });
};

module.exports = { createRide, getRideById, acceptRide, startRide, completeRide, getRides };
