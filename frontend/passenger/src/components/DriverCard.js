import React from 'react';
import { View, Text, StyleSheet, Image, Linking, TouchableOpacity } from 'react-native';
import { COLORS } from '../utils/constants';

const DriverCard = ({ driver, vehicle }) => {
    if (!driver) return null;

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <View style={styles.driverInfo}>
                    <Text style={styles.name}>{driver.user?.name || 'Driver'}</Text>
                    <Text style={styles.rating}>⭐ {driver.rating || '5.0'}</Text>
                </View>
                <Image
                    source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1995/1995470.png' }}
                    style={styles.avatar}
                />
            </View>

            <View style={styles.divider} />

            <View style={styles.vehicleInfo}>
                <Text style={styles.vehicleText}>
                    {vehicle?.color} {vehicle?.make} {vehicle?.model}
                </Text>
                <Text style={styles.plate}>{vehicle?.plate_number}</Text>
            </View>

            <View style={styles.actions}>
                <TouchableOpacity
                    style={styles.callButton}
                    onPress={() => Linking.openURL(`tel:${driver.user?.phone || '123'}`)}
                >
                    <Text style={styles.callText}>Call Driver</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.white,
        padding: 15,
        borderRadius: 15,
        margin: 10,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    rating: {
        marginTop: 5,
        color: COLORS.textLight,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.gray,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.gray,
        marginVertical: 10,
    },
    vehicleInfo: {
        marginBottom: 10,
    },
    vehicleText: {
        fontSize: 16,
        color: COLORS.text,
        fontWeight: '600',
    },
    plate: {
        fontSize: 14,
        color: COLORS.textLight,
        marginTop: 2,
    },
    callButton: {
        backgroundColor: COLORS.success,
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    callText: {
        color: COLORS.white,
        fontWeight: 'bold',
    }
});

export default DriverCard;
