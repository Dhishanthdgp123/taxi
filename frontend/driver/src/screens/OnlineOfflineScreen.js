import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform } from 'react-native';
import { COLORS } from '../utils/constants';
import DriverMap from '../components/MapView';
import RidePopup from '../components/RidePopup';
import useAuthStore from '../store/auth.store';
import useRideStore from '../store/ride.store';
import { getSocket } from '../services/socket';
import { startLocationTracking, stopLocationTracking } from '../services/gps';
import * as Location from 'expo-location';

const OnlineOfflineScreen = ({ navigation }) => {
    const { driver, logout } = useAuthStore();
    const { isOnline, setIsOnline, request, setRequest, setRide, acceptRide } = useRideStore();
    const [region, setRegion] = useState(null);

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') return;

            let location = await Location.getCurrentPositionAsync({});
            setRegion({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
            });
        })();
    }, []);

    useEffect(() => {
        const socket = getSocket();

        socket.on('new_ride_request', (data) => {
            setRequest(data);
        });

        return () => {
            socket.off('new_ride_request');
        };
    }, []);

    const toggleStatus = () => {
        if (isOnline) {
            stopLocationTracking();
            setIsOnline(false);
            // emit offline (assuming socket connected)
            const socket = getSocket();
            socket.emit('driver_offline', driver.id);
        } else {
            startLocationTracking(driver.id);
            setIsOnline(true);
            const socket = getSocket();
            socket.emit('driver_online', driver.id);
        }
    };

    const handleAccept = async () => {
        if (!request) return;
        try {
            const ride = await acceptRide(request.id);
            navigation.navigate('Navigation', { ride });
        } catch (error) {
            Alert.alert('Error', 'Failed to accept ride. It might be taken.');
            setRequest(null);
        }
    };

    return (
        <View style={styles.container}>
            <DriverMap region={region} />

            <RidePopup
                visible={!!request}
                request={request}
                onAccept={handleAccept}
                onDecline={() => setRequest(null)}
            />

            <View style={styles.footer}>
                <View style={styles.statusInfo}>
                    <Text style={styles.statusText}>Status: {isOnline ? 'ONLINE' : 'OFFLINE'}</Text>
                    <Text style={styles.welcome}>Hi, {driver?.user?.name}</Text>
                </View>

                <TouchableOpacity
                    style={[styles.button, isOnline ? styles.btnOffline : styles.btnOnline]}
                    onPress={toggleStatus}
                >
                    <Text style={styles.btnText}>{isOnline ? 'GO OFFLINE' : 'GO ONLINE'}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    footer: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        backgroundColor: COLORS.white,
        padding: 20,
        borderRadius: 15,
        elevation: 5,
    },
    statusInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    statusText: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    welcome: {
        color: COLORS.textLight,
    },
    button: {
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 10,
    },
    btnOnline: {
        backgroundColor: COLORS.success,
    },
    btnOffline: {
        backgroundColor: COLORS.danger,
    },
    btnText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: 18,
    },
    logoutBtn: {
        alignItems: 'center',
    },
    logoutText: {
        color: COLORS.danger,
    }
});

export default OnlineOfflineScreen;
