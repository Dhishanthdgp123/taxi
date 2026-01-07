import { create } from 'zustand';

const useRideStore = create((set) => ({
    ride: null,
    status: 'IDLE', // IDLE, SEARCHING, ACCEPTED, STARTED, COMPLETED, CANCELLED

    setRide: (ride) => set({ ride }),
    setStatus: (status) => set({ status }),

    clearRide: () => set({ ride: null, status: 'IDLE' }),
}));

export default useRideStore;
