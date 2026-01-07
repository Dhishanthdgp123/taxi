import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';

import useAuthStore from '../store/auth.store';

// Screens
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import BookRideScreen from '../screens/BookRideScreen';
import OtpScreen from '../screens/OtpScreen';
import RideSummaryScreen from '../screens/RideSummaryScreen';
import LiveTrackingScreen from '../screens/LiveTrackingScreen';

// ✅ ONLY ONE STACK (native-stack)
const Stack = createNativeStackNavigator();

// Loading screen
const LoadingScreen = () => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#000" />
    </View>
);

const AppNavigator = () => {
    const { isAuthenticated, isLoading, loadUser } = useAuthStore();

    useEffect(() => {
        loadUser();
    }, []);

    if (isLoading) {
        return <LoadingScreen />;
    }

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {!isAuthenticated ? (
                    <Stack.Screen name="Login" component={LoginScreen} />
                ) : (
                    <>
                        <Stack.Screen name="Home" component={HomeScreen} />
                        <Stack.Screen name="BookRide" component={BookRideScreen} />
                        <Stack.Screen name="Otp" component={OtpScreen} />
                        <Stack.Screen name="LiveTracking" component={LiveTrackingScreen} />
                        <Stack.Screen name="RideSummary" component={RideSummaryScreen} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
