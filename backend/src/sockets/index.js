const { Server } = require('socket.io');

const registerPassengerHandlers = require('./passenger.socket');
const registerDriverHandlers = require('./driver.socket');

let io;

const init = (httpServer) => {
    io = new Server(httpServer, {
        cors: {
            origin: '*',
            methods: ['GET', 'POST'],
        },
    });

    io.on('connection', (socket) => {
        console.log('New client connected:', socket.id);

        registerPassengerHandlers(socket);
        registerDriverHandlers(socket);

        socket.on('disconnect', () => {
            console.log('Client disconnected:', socket.id);
        });
    });

    return io;
};

const getIO = () => {
    if (!io) {
        throw new Error('Socket.io not initialized!');
    }
    return io;
};

module.exports = { init, getIO };
