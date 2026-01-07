import io from 'socket.io-client';

const SOCKET_URL = 'http://10.0.2.2:5000'; // Same as API URL

let socket;

export const initSocket = (passengerId) => {
    socket = io(SOCKET_URL);

    socket.on('connect', () => {
        console.log('Socket connected:', socket.id);
        if (passengerId) {
            socket.emit('join_passenger', passengerId);
        }
    });

    socket.on('disconnect', () => {
        console.log('Socket disconnected');
    });

    return socket;
};

export const getSocket = () => {
    if (!socket) {
        throw new Error('Socket not initialized');
    }
    return socket;
};

export const disconnectSocket = () => {
    if (socket) {
        socket.disconnect();
        socket = null;
    }
};
