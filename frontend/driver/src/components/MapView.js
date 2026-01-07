import React from 'react';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { StyleSheet, View } from 'react-native';

const DriverMap = ({ region, routeCoords, pickup, drop }) => {
    return (
        <View style={styles.container}>
            <MapView
                style={styles.map}
                initialRegion={region}
                showsUserLocation={true}
                region={region}
            >
                {pickup && (
                    <Marker coordinate={{ latitude: pickup.lat, longitude: pickup.lng }} pinColor="green" title="Pickup" />
                )}
                {drop && (
                    <Marker coordinate={{ latitude: drop.lat, longitude: drop.lng }} pinColor="red" title="Drop" />
                )}

                {routeCoords && routeCoords.length > 0 && (
                    <Polyline coordinates={routeCoords} strokeWidth={4} strokeColor="black" />
                )}
            </MapView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        width: '100%',
        height: '100%',
    }
});

export default DriverMap;
