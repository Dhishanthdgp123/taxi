import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

const useAuthStore = create((set, get) => ({
    user: null,
    token: null,
    isLoading: true,
    isAuthenticated: false,

    // Initialize: Check for stored token
    loadUser: async () => {
        try {
            const token = await AsyncStorage.getItem('token');
            const user = await AsyncStorage.getItem('user');

            if (token && user) {
                // Set info to state
                set({
                    token,
                    user: JSON.parse(user),
                    isAuthenticated: true,
                    isLoading: false
                });
                // Set API header (optional, assuming api.js handles it or we do it here)
                // api.defaults.headers.common['Authorization'] = `Bearer ${token}`; 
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
            const { token, user } = response.data;

            await AsyncStorage.setItem('token', token);
            await AsyncStorage.setItem('user', JSON.stringify(user));

            set({ token, user, isAuthenticated: true });
            return true;
        } catch (error) {
            console.error('Login failed', error);
            throw error;
        }
    },

    register: async (name, email, password) => {
        try {
            const response = await api.post('/auth/register', {
                name,
                email,
                password,
                role: 'passenger'
            });
            const { token, user } = response.data;

            await AsyncStorage.setItem('token', token);
            await AsyncStorage.setItem('user', JSON.stringify(user));

            set({ token, user, isAuthenticated: true });
            return true;
        } catch (error) {
            console.error('Registration failed', error);
            throw error;
        }
    },

    logout: async () => {
        await AsyncStorage.removeItem('token');
        await AsyncStorage.removeItem('user');
        set({ token: null, user: null, isAuthenticated: false });
    },
}));

export default useAuthStore;
