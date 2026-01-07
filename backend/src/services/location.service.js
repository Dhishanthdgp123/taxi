const redis = require('../config/redis');

const updateDriverLocation = async (driverId, lat, lng) => {
    try {
        await redis.geoadd('drivers:locations', lng, lat, driverId);
        // Set expiry if needed, or manage active list separately
    } catch (error) {
        console.error('Error updating driver location:', error);
        throw error;
    }
};

const removeDriverLocation = async (driverId) => {
    try {
        await redis.zrem('drivers:locations', driverId);
    } catch (error) {
        console.error('Error removing driver location:', error);
        throw error;
    }
};

const getNearbyDrivers = async (lat, lng, radiusKm = 5) => {
    try {
        // GEORADIUS key longitude latitude radius unit WITHDIST WITHCOORD
        const drivers = await redis.georadius(
            'drivers:locations',
            lng,
            lat,
            radiusKm,
            'km',
            'WITHDIST',
            'WITHCOORD'
        );
        // Parse result: [[driverId, distance, [lng, lat]], ...]
        return drivers.map(([id, distance, coords]) => ({
            id,
            distance,
            lat: coords[1],
            lng: coords[0]
        }));
    } catch (error) {
        console.error('Error searching drivers:', error);
        return [];
    }
};

module.exports = { updateDriverLocation, removeDriverLocation, getNearbyDrivers };
