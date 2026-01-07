import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import CustomMapView from '../components/MapView';
import { getCurrentLocation } from '../services/location';
import { COLORS } from '../utils/constants';

const HomeScreen = ({ navigation }) => {
    const [region, setRegion] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadLocation();
    }, []);

    const loadLocation = async () => {
        try {
            const { lat, lng } = await getCurrentLocation();
            setRegion({
                latitude: lat,
                longitude: lng,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
            });
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <CustomMapView region={region} />

            <View style={styles.searchContainer}>
                <Text style={styles.greeting}>Good Morning, User</Text>
                <TouchableOpacity
                    style={styles.searchBox}
                    onPress={() => navigation.navigate('BookRide', { region })}
                >
                    <Text style={styles.searchText}>Where to?</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    searchContainer: {
        position: 'absolute',
        top: 50,
        width: '90%',
        alignSelf: 'center',
    },
    greeting: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000', // Assuming map is light, or use white text shadow
        marginBottom: 10,
        textShadowColor: 'rgba(255, 255, 255, 0.75)',
        textShadowOffset: { width: -1, height: 1 },
        textShadowRadius: 10
    },
    searchBox: {
        backgroundColor: COLORS.white,
        padding: 15,
        borderRadius: 8,
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 2 },
    },
    searchText: {
        fontSize: 18,
        color: COLORS.textLight,
        fontWeight: '600',
    }
});

export default HomeScreen;
