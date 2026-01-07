import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { COLORS } from '../utils/constants';

const RidePopup = ({ visible, request, onAccept, onDecline }) => {
    if (!request) return null;

    return (
        <Modal transparent visible={visible} animationType="slide">
            <View style={styles.overlay}>
                <View style={styles.popup}>
                    <Text style={styles.title}>New Ride Request! 🚖</Text>

                    <View style={styles.info}>
                        <Text style={styles.label}>Pickup</Text>
                        <Text style={styles.value}>{request.pickup_address}</Text>

                        <Text style={styles.label}>Distance</Text>
                        <Text style={styles.value}>{request.distance} km</Text>

                        <Text style={styles.label}>Estimated Fare</Text>
                        <Text style={styles.fare}>${request.fare}</Text>
                    </View>

                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.declineBtn} onPress={onDecline}>
                            <Text style={styles.declineText}>Decline</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.acceptBtn} onPress={onAccept}>
                            <Text style={styles.acceptText}>Accept Ride</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    popup: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        elevation: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: COLORS.text,
    },
    info: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        color: COLORS.textLight,
        marginTop: 10,
    },
    value: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    fare: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.success,
        marginTop: 5,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    declineBtn: {
        backgroundColor: COLORS.gray,
        padding: 15,
        borderRadius: 10,
        width: '45%',
        alignItems: 'center',
    },
    declineText: {
        color: COLORS.text,
        fontWeight: 'bold',
    },
    acceptBtn: {
        backgroundColor: COLORS.primary,
        padding: 15,
        borderRadius: 10,
        width: '45%',
        alignItems: 'center',
    },
    acceptText: {
        color: COLORS.white,
        fontWeight: 'bold',
    },
});

export default RidePopup;
