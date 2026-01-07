import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, RIDE_STATUS } from '../utils/constants';

const RideStatus = ({ status }) => {
    const getStatusColor = () => {
        switch (status) {
            case RIDE_STATUS.SEARCHING: return COLORS.secondary;
            case RIDE_STATUS.ACCEPTED: return COLORS.primary;
            case RIDE_STATUS.STARTED: return COLORS.success;
            case RIDE_STATUS.COMPLETED: return COLORS.success;
            case RIDE_STATUS.CANCELLED: return COLORS.danger;
            default: return COLORS.gray;
        }
    };

    const getStatusText = () => {
        switch (status) {
            case RIDE_STATUS.SEARCHING: return 'Finding your ride...';
            case RIDE_STATUS.ACCEPTED: return 'Driver is on the way';
            case RIDE_STATUS.STARTED: return 'Trip in progress';
            case RIDE_STATUS.COMPLETED: return 'Trip Completed';
            case RIDE_STATUS.CANCELLED: return 'Trip Cancelled';
            default: return status;
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: getStatusColor() }]}>
            <Text style={[
                styles.text,
                { color: status === RIDE_STATUS.SEARCHING ? COLORS.text : COLORS.white }
            ]}>
                {getStatusText()}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default RideStatus;
