import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image } from 'react-native';
import { COLORS } from '../utils/constants';
import useRideStore from '../store/ride.store';
import DriverMap from '../components/MapView';

const EndRideScreen = ({ navigation, route }) => {
    const { ride } = route.params || {};
    const { completeRide } = useRideStore();
    const [loading, setLoading] = useState(false);

    const handleComplete = async () => {
        setLoading(true);
        try {
            await completeRide(ride.id);
            Alert.alert('Success', 'Ride Completed!');
            navigation.reset({
                index: 0,
                routes: [{ name: 'OnlineOffline' }], // Go back to dashboard
            });
        } catch (error) {
            Alert.alert('Error', 'Failed to complete ride');
        } finally {
            setLoading(false);
        }
    };

    const drop = { lat: ride?.drop_lat, lng: ride?.drop_lng };
    const pickup = { lat: ride?.pickup_lat, lng: ride?.pickup_lng };

    return (
        <View style={styles.container}>
            <View style={styles.mapContainer}>
                <DriverMap
                    region={{
                        latitude: drop.lat,
                        longitude: drop.lng,
                        latitudeDelta: 0.05,
                        longitudeDelta: 0.05
                    }}
                    drop={drop}
                    pickup={pickup} // Show full route history context
                />
            </View>

            <View style={styles.panel}>
                <Text style={styles.status}>ON TRIP</Text>
                <Text style={styles.address}>Heading to {ride?.drop_address}</Text>

                <View style={styles.fareInfo}>
                    <Text style={styles.fareLabel}>Collect Cash</Text>
                    <Text style={styles.fareAmount}>${ride?.fare}</Text>
                </View>

                <TouchableOpacity
                    style={styles.completeBtn}
                    onPress={handleComplete}
                    disabled={loading}
                >
                    <Text style={styles.btnText}>{loading ? 'Finishing...' : 'Complete Ride'}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    mapContainer: { flex: 0.6 },
    panel: {
        flex: 0.4,
        backgroundColor: COLORS.white,
        padding: 20,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        marginTop: -20,
        alignItems: 'center',
    },
    status: {
        color: COLORS.success,
        fontWeight: 'bold',
        letterSpacing: 2,
        marginBottom: 10,
    },
    address: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30,
    },
    fareInfo: {
        backgroundColor: COLORS.gray,
        padding: 15,
        borderRadius: 15,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    fareLabel: {
        fontSize: 16,
        color: COLORS.textLight,
    },
    fareAmount: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    completeBtn: {
        backgroundColor: COLORS.primary,
        width: '100%',
        padding: 18,
        borderRadius: 15,
        alignItems: 'center',
    },
    btnText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
    }
});

export default EndRideScreen;
