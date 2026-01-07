import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';
import { initSocket, disconnectSocket } from '../services/socket';

const useAuthStore = create((set, get) => ({
    user: null,
    driver: null, // Driver profile
    token: null,
    isLoading: true,
    isAuthenticated: false,

    loadUser: async () => {
        try {
            const token = await AsyncStorage.getItem('token');
            const user = await AsyncStorage.getItem('user');
            const driver = await AsyncStorage.getItem('driver');

            if (token && user) {
                set({
                    token,
                    user: JSON.parse(user),
                    driver: driver ? JSON.parse(driver) : null,
                    isAuthenticated: true,
                    isLoading: false
                });

                // Init socket if driver exists
                if (driver) {
                    initSocket(JSON.parse(driver).id);
                }

            } else {
                set({ isLoading: false, isAuthenticated: false });
            }
        } catch (e) {
            console.error('Failed to load user', e);
            set({ isLoading: false, isAuthenticated: false });
        }
    },

    login: async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            const { token, user, driver } = response.data;

            if (user.role !== 'driver') {
                throw new Error('Not authorized as a driver');
            }

            await AsyncStorage.setItem('token', token);
            await AsyncStorage.setItem('user', JSON.stringify(user));
            if (driver) {
                await AsyncStorage.setItem('driver', JSON.stringify(driver));
                initSocket(driver.id);
            }

            set({ token, user, driver, isAuthenticated: true });
            return true;
        } catch (error) {
            console.error('Login failed', error);
            throw error;
        }
    },

    logout: async () => {
        disconnectSocket();
        await AsyncStorage.removeItem('token');
        await AsyncStorage.removeItem('user');
        await AsyncStorage.removeItem('driver');
        set({ token: null, user: null, driver: null, isAuthenticated: false });
    },
}));

export default useAuthStore;
