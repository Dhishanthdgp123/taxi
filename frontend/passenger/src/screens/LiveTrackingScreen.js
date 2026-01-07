import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import MapView, { Marker, AnimatedRegion } from 'react-native-maps';
import { COLORS } from '../utils/constants';
import { getSocket } from '../services/socket';
import DriverCard from '../components/DriverCard';
import RideStatus from '../components/RideStatus';

const LiveTrackingScreen = ({ navigation, route }) => {
    const { ride } = route.params || {};
    const [driverLocation, setDriverLocation] = useState(null);

    const driverAnimatedRegion = useRef(new AnimatedRegion({
        latitude: ride?.pickup_lat || 37.78825,
        longitude: ride?.pickup_lng || -122.4324,
        latitudeDelta: 0,
        longitudeDelta: 0,
    })).current;

    useEffect(() => {
        const socket = getSocket();
        socket.on('driver_location_update', (location) => {
            const newCoordinate = {
                latitude: location.lat,
                longitude: location.lng,
                duration: 2000,
            };

            if (Platform.OS === 'android') {
                if (driverAnimatedRegion) {
                    driverAnimatedRegion.animateMarkerToCoordinate(newCoordinate, 2000);
                }
            } else {
                driverAnimatedRegion.timing(newCoordinate).start();
            }

            setDriverLocation(newCoordinate);
        });

        socket.on('ride_completed', (ride) => {
            navigation.navigate('RideSummary', { ride });
        });

        return () => {
            socket.off('driver_location_update');
            socket.off('ride_completed');
        };
    }, []);

    return (
        <View style={styles.container}>
            <MapView
                style={styles.map}
                initialRegion={{
                    latitude: ride?.pickup_lat,
                    longitude: ride?.pickup_lng,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }}
            >
                {driverLocation && (
                    <Marker.Animated
                        coordinate={driverAnimatedRegion}
                        title="Your Driver"
                    >
                        <View style={styles.marker}>
                            <Text>🚕</Text>
                        </View>
                    </Marker.Animated>
                )}
            </MapView>

            <View style={styles.footer}>
                <RideStatus status={ride?.status || 'STARTED'} />
                <DriverCard driver={ride?.driver} vehicle={ride?.driver?.vehicle} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    map: { flex: 1 },
    marker: { backgroundColor: 'yellow', padding: 5, borderRadius: 5 },
    footer: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
    }
});

export default LiveTrackingScreen;
