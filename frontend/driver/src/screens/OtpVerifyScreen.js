import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { COLORS } from '../utils/constants';
import useRideStore from '../store/ride.store';

const OtpVerifyScreen = ({ navigation, route }) => {
    const { ride } = route.params || {};
    const [otp, setOtp] = useState('');
    const { startRide } = useRideStore();
    const [loading, setLoading] = useState(false);

    const handleStart = async () => {
        if (otp.length !== 4) {
            Alert.alert('Error', 'Please enter a valid 4-digit OTP');
            return;
        }

        setLoading(true);
        try {
            const startedRide = await startRide(ride.id, otp);
            navigation.navigate('EndRide', { ride: startedRide }); // Transition to "On Trip" / End Ride screen
        } catch (error) {
            Alert.alert('Error', error.response?.data?.message || 'Invalid OTP');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Enter OTP</Text>
            <Text style={styles.subtitle}>Ask passenger for the 4-digit code</Text>

            <TextInput
                style={styles.input}
                value={otp}
                onChangeText={setOtp}
                keyboardType="number-pad"
                maxLength={4}
                placeholder="----"
                placeholderTextColor={COLORS.textLight}
            />

            <TouchableOpacity
                style={styles.button}
                onPress={handleStart}
                disabled={loading}
            >
                <Text style={styles.btnText}>{loading ? 'Verifying...' : 'Start Ride'}</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.white,
        marginBottom: 10,
    },
    subtitle: {
        color: COLORS.secondary,
        marginBottom: 40,
    },
    input: {
        backgroundColor: COLORS.white,
        width: '80%',
        padding: 20,
        borderRadius: 15,
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        letterSpacing: 10,
        marginBottom: 40,
    },
    button: {
        backgroundColor: COLORS.success,
        padding: 20,
        borderRadius: 15,
        width: '100%',
        alignItems: 'center',
    },
    btnText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default OtpVerifyScreen;
