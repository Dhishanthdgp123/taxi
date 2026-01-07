import * as Location from 'expo-location';

export const getCurrentLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
        throw new Error('Permission to access location was denied');
    }

    let location = await Location.getCurrentPositionAsync({});
    return {
        lat: location.coords.latitude,
        lng: location.coords.longitude,
    };
};

export const getAddressFromCoords = async (lat, lng) => {
    // Placeholder for Geocoding
    // Ideally use Google Maps Geocoding API here
    return `Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
};
