import { create } from 'zustand';
import api from '../services/api';

const useRideStore = create((set) => ({
    ride: null,
    request: null, // Pending request
    isOnline: false,

    setRide: (ride) => set({ ride }),
    setRequest: (request) => set({ request }),
    setIsOnline: (status) => set({ isOnline: status }),

    toggleOnline: async (driverId, currentStatus) => {
        try {
            // Ideally call API
            // For now just toggle local and emit socket event in component
            set({ isOnline: !currentStatus });
        } catch (err) {
            console.error(err);
        }
    },

    acceptRide: async (rideId) => {
        try {
            const res = await api.post(`/ride/${rideId}/accept`);
            set({ ride: res.data, request: null }); // Clear request, set active ride
            return res.data;
        } catch (err) {
            throw err;
        }
    },

    startRide: async (rideId, otp) => {
        try {
            const res = await api.post(`/ride/${rideId}/start`, { otp });
            set({ ride: res.data });
            return res.data;
        } catch (err) {
            throw err;
        }
    },

    completeRide: async (rideId) => {
        try {
            const res = await api.post(`/ride/${rideId}/complete`);
            set({ ride: null }); // Clear ride
            return res.data;
        } catch (err) {
            throw err;
        }
    }
}));

export default useRideStore;
