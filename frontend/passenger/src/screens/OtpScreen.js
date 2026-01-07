import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../utils/constants';

const OtpScreen = ({ route }) => {
    const { otp, driver } = route.params || {};

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Ride Accepted!</Text>
            <Text style={styles.subtitle}>Share this OTP with your driver</Text>

            <View style={styles.otpContainer}>
                <Text style={styles.otp}>{otp || '----'}</Text>
            </View>

            <Text style={styles.driverText}>Driver: {driver?.user?.name}</Text>
            <Text style={styles.plateText}>{driver?.vehicle?.plate_number}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.white,
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.white,
        opacity: 0.8,
        marginBottom: 40,
    },
    otpContainer: {
        backgroundColor: COLORS.white,
        paddingHorizontal: 40,
        paddingVertical: 20,
        borderRadius: 15,
        marginBottom: 40,
    },
    otp: {
        fontSize: 48,
        fontWeight: 'bold',
        color: COLORS.text,
        letterSpacing: 10,
    },
    driverText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.white,
    },
    plateText: {
        fontSize: 16,
        color: COLORS.white,
        marginTop: 5,
    }
});

export default OtpScreen;
