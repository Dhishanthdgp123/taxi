import io from 'socket.io-client';
import { API_URL } from '../utils/constants';

let socket;

export const initSocket = (driverId) => {
    socket = io(API_URL.replace('/api', ''), {
        transports: ['websocket'],
        query: { driverId },
    });

    socket.on('connect', () => {
        console.log('Driver Socket Connected:', socket.id);
        if (driverId) {
            socket.emit('join_driver', driverId);
        }
    });

    socket.on('disconnect', () => {
        console.log('Driver Socket Disconnected');
    });

    return socket;
};

export const getSocket = () => {
    if (!socket) {
        throw new Error('Socket not initialized. Call initSocket first.');
    }
    return socket;
};

export const disconnectSocket = () => {
    if (socket) {
        socket.disconnect();
        socket = null;
    }
};
