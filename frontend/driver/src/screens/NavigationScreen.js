import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Linking } from 'react-native';
import { COLORS } from '../utils/constants';
import DriverMap from '../components/MapView';

const NavigationScreen = ({ navigation, route }) => {
    const { ride } = route.params || {};

    // Parse lat/lng
    const pickup = { lat: ride?.pickup_lat, lng: ride?.pickup_lng };
    const drop = { lat: ride?.drop_lat, lng: ride?.drop_lng };

    // Simulating state: Arrived -> Start Ride (OTP)
    const [hasArrived, setHasArrived] = useState(false);

    const openMaps = (lat, lng, label) => {
        const url = `geo:${lat},${lng}?q=${lat},${lng}(${label})`;
        Linking.openURL(url);
    };

    const handleArrived = () => {
        setHasArrived(true);
        // Notify backend if needed, or simply switch UI to OTP input
        navigation.navigate('OtpVerify', { ride });
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerText}>Picking up Passenger</Text>
                <Text style={styles.subText}>{ride?.passenger?.name || 'Passenger'}</Text>
            </View>

            <DriverMap
                region={{
                    latitude: pickup.lat,
                    longitude: pickup.lng,
                    latitudeDelta: 0.05,
                    longitudeDelta: 0.05
                }}
                pickup={pickup}
            />

            <View style={styles.footer}>
                <Text style={styles.addressLabel}>Pickup Location</Text>
                <Text style={styles.address}>{ride?.pickup_address}</Text>

                <View style={styles.actions}>
                    <TouchableOpacity
                        style={[styles.button, styles.navBtn]}
                        onPress={() => openMaps(pickup.lat, pickup.lng, 'Pickup')}
                    >
                        <Text style={styles.btnText}>Navigate</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, styles.primaryBtn]}
                        onPress={handleArrived}
                    >
                        <Text style={styles.btnText}>I've Arrived</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        padding: 15,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
    },
    headerText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
    subText: {
        color: COLORS.secondary,
        marginTop: 4,
    },
    footer: {
        backgroundColor: COLORS.white,
        padding: 20,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    addressLabel: {
        color: COLORS.textLight,
        fontSize: 12,
    },
    address: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 20,
        color: COLORS.text,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    button: {
        padding: 15,
        borderRadius: 10,
        width: '48%',
        alignItems: 'center',
    },
    navBtn: {
        backgroundColor: COLORS.gray,
    },
    primaryBtn: {
        backgroundColor: COLORS.primary,
    },
    btnText: {
        color: COLORS.text, // or white depending on bg
        fontWeight: 'bold',
    }
});

export default NavigationScreen;
