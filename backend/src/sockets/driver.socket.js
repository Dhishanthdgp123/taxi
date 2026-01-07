const Driver = require('../models/Driver.model');
const locationService = require('../services/location.service');
const { getIO } = require('./index');

const registerDriverHandlers = (socket) => {
    // Join a room based on driver ID
    // Store driverId on socket for disconnect handling
    socket.on('join_driver', (driverId) => {
        socket.driverId = driverId;
        socket.join(`driver_${driverId}`);
        console.log(`Driver ${driverId} joined room driver_${driverId}`);
    });

    socket.on('disconnect', async () => {
        const driverId = socket.driverId;
        if (driverId) {
            console.log(`Driver ${driverId} disconnected unexpectedly`);
            // Notify anyone listening to 'driver_{id}' that signal is lost
            // Note: Does not mark offline immediately to allow reconnection
            socket.to(`driver_${driverId}`).emit('driver_signal_lost');
        }
    });

    // Handle location updates
    socket.on('update_location', async (data) => {
        const { driverId, lat, lng, passengerId } = data; // activePassengerId sent by driver app if on trip
        // Update in Redis GEO
        try {
            await locationService.updateDriverLocation(driverId, lat, lng);

            // If there is an active passenger (on trip/approach), emit directly to them
            if (passengerId) {
                const io = getIO();
                io.to(`passenger_${passengerId}`).emit('driver_location_update', { lat, lng });
            }
        } catch (err) {
            console.error('Redis GEO error:', err);
        }
    });

    socket.on('driver_online', async (driverId) => {
        try {
            await Driver.update({ is_online: true, status: 'available' }, { where: { id: driverId } });
            console.log(`Driver ${driverId} is now ONLINE`);
            socket.emit('driver_status_updated', { is_online: true });
        } catch (err) {
            console.error('Error coming online:', err);
        }
    });

    socket.on('driver_offline', async (driverId) => {
        try {
            await Driver.update({ is_online: false, status: 'busy' }, { where: { id: driverId } });
            await locationService.removeDriverLocation(driverId);
            console.log(`Driver ${driverId} is now OFFLINE`);
            socket.emit('driver_status_updated', { is_online: false });
        } catch (err) {
            console.error('Error going offline:', err);
        }
    });
};

module.exports = registerDriverHandlers;
