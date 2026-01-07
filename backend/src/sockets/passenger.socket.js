const { getIO } = require('./index');

const registerPassengerHandlers = (socket) => {
    // Join a room based on passenger ID
    socket.on('join_passenger', (passengerId) => {
        socket.join(`passenger_${passengerId}`);
        console.log(`Passenger ${passengerId} joined room passenger_${passengerId}`);
    });

    // Example: Listen for custom events from passenger
    socket.on('request_ride', (data) => {
        console.log('Ride requested via socket:', data);
        // Logic to find drivers and emit 'new_ride_request'
        // This might be better handled in the controller, but sockets can do it too.
    });
};

module.exports = registerPassengerHandlers;
