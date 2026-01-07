import * as Location from 'expo-location';
import { getSocket } from './socket';

let locationSubscription = null;

export const startLocationTracking = async (driverId) => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
        console.error('Permission to access location was denied');
        return;
    }

    locationSubscription = await Location.watchPositionAsync(
        {
            accuracy: Location.Accuracy.High,
            timeInterval: 4000,
            distanceInterval: 10,
        },
        (location) => {
            const { latitude, longitude } = location.coords;
            const socket = getSocket();

            console.log('Emitting location:', latitude, longitude);
            socket.emit('update_location', {
                driverId,
                lat: latitude,
                lng: longitude
            });
        }
    );
};

export const stopLocationTracking = () => {
    if (locationSubscription) {
        locationSubscription.remove();
        locationSubscription = null;
    }
};
