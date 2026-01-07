import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { COLORS } from '../utils/constants';
import DriverMap from '../components/MapView';
import useRideStore from '../store/ride.store';

const RideRequestScreen = ({ navigation, route }) => {
    const { request } = route.params || {};
    const { acceptRide, setRequest } = useRideStore();

    if (!request) return null;

    const pickup = { lat: request.pickup_lat, lng: request.pickup_lng };
    const drop = { lat: request.drop_lat, lng: request.drop_lng };

    const handleAccept = async () => {
        try {
            const ride = await acceptRide(request.id);
            navigation.replace('Navigation', { ride });
        } catch (error) {
            Alert.alert('Error', 'Failed to accept ride. It might be taken.');
            navigation.goBack();
        }
    };

    const handleDecline = () => {
        setRequest(null);
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerText}>New Ride Request</Text>
                <Text style={styles.timer}>Expires in 30s</Text>
            </View>

            <View style={styles.mapContainer}>
                <DriverMap
                    region={{
                        latitude: pickup.lat,
                        longitude: pickup.lng,
                        latitudeDelta: 0.05,
                        longitudeDelta: 0.05
                    }}
                    pickup={pickup}
                    drop={drop}
                />
            </View>

            <View style={styles.footer}>
                <View style={styles.row}>
                    <View>
                        <Text style={styles.label}>Estimated Fare</Text>
                        <Text style={styles.fare}>${request.fare}</Text>
                    </View>
                    <View>
                        <Text style={styles.label}>Distance</Text>
                        <Text style={styles.value}>{request.distance} km</Text>
                    </View>
                </View>

                <View style={styles.addressContainer}>
                    <Text style={styles.label}>Pickup</Text>
                    <Text style={styles.address}>{request.pickup_address}</Text>

                    <View style={styles.divider} />

                    <Text style={styles.label}>Drop-off</Text>
                    <Text style={styles.address}>{request.drop_address}</Text>
                </View>

                <View style={styles.actions}>
                    <TouchableOpacity style={styles.declineBtn} onPress={handleDecline}>
                        <Text style={styles.declineText}>Decline</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.acceptBtn} onPress={handleAccept}>
                        <Text style={styles.acceptText}>Accept Ride</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    header: {
        position: 'absolute',
        top: 40,
        left: 20,
        right: 20,
        backgroundColor: COLORS.primary,
        padding: 15,
        borderRadius: 10,
        zIndex: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        elevation: 5,
    },
    headerText: { color: COLORS.white, fontWeight: 'bold', fontSize: 18 },
    timer: { color: COLORS.secondary, fontWeight: 'bold' },
    mapContainer: { flex: 0.6 },
    footer: {
        flex: 0.4,
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        elevation: 10,
        marginTop: -20,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    label: { color: COLORS.textLight, fontSize: 12 },
    fare: { fontSize: 24, fontWeight: 'bold', color: COLORS.success },
    value: { fontSize: 18, fontWeight: 'bold', color: COLORS.text },
    addressContainer: { marginBottom: 20 },
    address: { fontSize: 16, fontWeight: 'bold', color: COLORS.text, marginBottom: 5 },
    divider: { height: 1, backgroundColor: COLORS.gray, marginVertical: 10 },
    actions: { flexDirection: 'row', justifyContent: 'space-between' },
    declineBtn: {
        backgroundColor: COLORS.gray,
        padding: 15,
        borderRadius: 10,
        width: '45%',
        alignItems: 'center',
    },
    declineText: { color: COLORS.text, fontWeight: 'bold' },
    acceptBtn: {
        backgroundColor: COLORS.primary,
        padding: 15,
        borderRadius: 10,
        width: '45%',
        alignItems: 'center',
    },
    acceptText: { color: COLORS.white, fontWeight: 'bold' },
});

export default RideRequestScreen;
