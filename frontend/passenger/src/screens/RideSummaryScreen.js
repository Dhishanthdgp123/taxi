import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../utils/constants';

const RideSummaryScreen = ({ navigation, route }) => {
    const { ride } = route.params || {};

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Ride Completed</Text>
            <Text style={styles.amount}>${ride?.fare || '0.00'}</Text>

            <View style={styles.details}>
                <Text style={styles.label}>Distance</Text>
                <Text style={styles.value}>{ride?.distance} km</Text>

                <View style={styles.divider} />

                <Text style={styles.label}>Pickup</Text>
                <Text style={styles.value}>{ride?.pickup_address}</Text>

                <View style={styles.divider} />

                <Text style={styles.label}>Drop-off</Text>
                <Text style={styles.value}>{ride?.drop_address}</Text>
            </View>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate('Home')}
            >
                <Text style={styles.buttonText}>Back to Home</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: COLORS.gray,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 20,
    },
    amount: {
        fontSize: 48,
        fontWeight: 'bold',
        color: COLORS.success,
        marginBottom: 40,
    },
    details: {
        width: '100%',
        backgroundColor: COLORS.white,
        padding: 20,
        borderRadius: 15,
        marginBottom: 30,
    },
    label: {
        color: COLORS.textLight,
        fontSize: 14,
        marginBottom: 5,
    },
    value: {
        color: COLORS.text,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.gray,
        marginVertical: 10,
    },
    button: {
        backgroundColor: COLORS.primary,
        padding: 15,
        borderRadius: 10,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default RideSummaryScreen;
