import React, { useState, useEffect, useRef } from 'react'; // Added useRef
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, Platform } from 'react-native';
import MapView, { Marker, AnimatedRegion } from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions'; // Import Directions
import * as Location from 'expo-location';
import api from '../services/api';
import useRideStore from '../store/ride.store';
import { getSocket, initSocket } from '../services/socket';

const GOOGLE_MAPS_APIKEY = 'YOUR_API_KEY'; // Replace with valid Key

const BookRideScreen = ({ navigation }) => {
    const [region, setRegion] = useState(null);
    const [pickup, setPickup] = useState(null);
    const [drop, setDrop] = useState({ lat: 37.78825, lng: -122.4324 }); // Dummy destination
    const { ride, setRide, status, setStatus } = useRideStore();

    // Use AnimatedRegion for smooth movement
    const driverAnimatedRegion = useRef(new AnimatedRegion({
        latitude: 37.78825, // Fallback/Initial
        longitude: -122.4324,
        latitudeDelta: 0.0,
        longitudeDelta: 0.0,
    })).current;

    const [driverLocation, setDriverLocation] = useState(null); // Keep state to render marker initially
    const [loading, setLoading] = useState(false);
    const [distance, setDistance] = useState(0);
    const [duration, setDuration] = useState(0);

    const [signalLost, setSignalLost] = useState(false);
    const locationTimeout = useRef(null);

    useEffect(() => {
        if (status === 'ACCEPTED' && ride) {
            navigation.navigate('Otp', {
                otp: ride.otp,
                driver: ride.driver
            });
        }
    }, [status, ride]);

    useEffect(() => {
        // ... (permissions and init)
        (async () => {
            // ... existing init logic
            // Init socket with dummy User ID
            initSocket('user-123');
        })();

        const socket = getSocket();

        const resetLocationTimeout = () => {
            setSignalLost(false);
            if (locationTimeout.current) clearTimeout(locationTimeout.current);
            locationTimeout.current = setTimeout(() => {
                setSignalLost(true);
            }, 10000); // 10 seconds without update = Signal Lost
        };

        socket.on('driver_location_update', (location) => {
            resetLocationTimeout(); // Reset timer on update

            const newCoordinate = {
                latitude: location.lat,
                longitude: location.lng,
                duration: 2000,
            };

            // ... (rest of animation logic)
            if (Platform.OS === 'android') {
                if (driverAnimatedRegion) {
                    driverAnimatedRegion.animateMarkerToCoordinate(newCoordinate, 2000);
                }
            } else {
                driverAnimatedRegion.timing(newCoordinate).start();
            }

            setDriverLocation({
                latitude: location.lat,
                longitude: location.lng,
            });
        });

        // Listen for explicit disconnect from backend
        socket.on('driver_signal_lost', () => {
            setSignalLost(true);
        });

        return () => {
            socket.off('driver_location_update');
            socket.off('driver_signal_lost');
            if (locationTimeout.current) clearTimeout(locationTimeout.current);
        };
    }, []);

    const handleBookRide = async () => {
        if (!pickup) return;

        setLoading(true);
        try {
            // 1. Call API to create ride
            const response = await api.post('/ride/request', {
                pickup_address: 'Current Location',
                pickup_lat: pickup.lat,
                pickup_lng: pickup.lng,
                drop_address: 'Downtown',
                drop_lat: drop.lat,
                drop_lng: drop.lng,
                fare: 150,
                distance: 10
            });

            const newRide = response.data;
            setRide(newRide);
            setStatus('SEARCHING');

            Alert.alert('Success', 'Ride Requested! Searching for drivers...');
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to request ride');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            {region ? (
                <MapView
                    style={styles.map}
                    initialRegion={region}
                    showsUserLocation={true}
                >
                    {/* Destination Marker */}
                    <Marker
                        coordinate={{ latitude: drop.lat, longitude: drop.lng }}
                        pinColor="blue"
                        title="Destination"
                    />

                    {/* Route Rendering */}
                    {pickup && drop && (
                        <MapViewDirections
                            origin={{ latitude: pickup.lat, longitude: pickup.lng }}
                            destination={{ latitude: drop.lat, longitude: drop.lng }}
                            apikey={GOOGLE_MAPS_APIKEY}
                            strokeWidth={3}
                            strokeColor="hotpink"
                            onReady={result => {
                                setDistance(result.distance);
                                setDuration(result.duration);
                            }}
                        />
                    )}

                    {/* Taxi Marker */}
                    {driverLocation && (
                        <Marker.Animated
                            coordinate={driverAnimatedRegion}
                            title="Your Taxi"
                            description="Approaching..."
                        >
                            <View style={{ backgroundColor: 'yellow', padding: 5, borderRadius: 5 }}>
                                <Text>🚕</Text>
                            </View>
                        </Marker.Animated>
                    )}
                </MapView>
            ) : (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#0000ff" />
                    <Text>Loading Map...</Text>
                </View>
            )}

            <View style={styles.bottomSheet}>
                {signalLost && driverLocation && (
                    <View style={styles.warningContainer}>
                        <Text style={styles.warningText}>⚠️ Weak Driver Signal</Text>
                    </View>
                )}
                <Text style={styles.title}>Where to?</Text>

                {/* Distance & ETA Info */}
                {distance > 0 && (
                    <View style={styles.metaContainer}>
                        <Text style={styles.metaText}>{distance.toFixed(1)} km</Text>
                        <Text style={styles.metaText}>{Math.ceil(duration)} min</Text>
                    </View>
                )}

                {status === 'SEARCHING' ? (
                    <View style={styles.searching}>
                        <ActivityIndicator size="small" color="#fff" />
                        <Text style={styles.searchingText}>Searching for drivers...</Text>
                    </View>
                ) : (
                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleBookRide}
                        disabled={loading}
                    >
                        <Text style={styles.buttonText}>{loading ? 'Booking...' : 'Book Ride'}</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        width: '100%',
        height: '100%',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomSheet: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        backgroundColor: 'white',
        padding: 20,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    metaContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 15,
    },
    metaText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#555',
    },
    button: {
        backgroundColor: 'black',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    searching: {
        flexDirection: 'row',
        backgroundColor: '#f39c12',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    searchingText: {
        color: 'white',
        marginLeft: 10,
        fontWeight: 'bold',
    },
    warningContainer: {
        backgroundColor: '#ff4444',
        padding: 10,
        borderRadius: 5,
        marginBottom: 10,
        alignItems: 'center',
    },
    warningText: {
        color: 'white',
        fontWeight: 'bold',
    }
});

export default BookRideScreen;
