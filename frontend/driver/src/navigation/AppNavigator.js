import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import useAuthStore from '../store/auth.store';
import { ActivityIndicator, View } from 'react-native';

// Screens
import LoginScreen from '../screens/LoginScreen';
import OnlineOfflineScreen from '../screens/OnlineOfflineScreen';
import NavigationScreen from '../screens/NavigationScreen';
import OtpVerifyScreen from '../screens/OtpVerifyScreen';
import EndRideScreen from '../screens/EndRideScreen';
import RideRequestScreen from '../screens/RideRequestScreen';

const Stack = createStackNavigator();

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
                        <Stack.Screen name="OnlineOffline" component={OnlineOfflineScreen} />
                        <Stack.Screen name="Navigation" component={NavigationScreen} />
                        <Stack.Screen name="OtpVerify" component={OtpVerifyScreen} />
                        <Stack.Screen name="EndRide" component={EndRideScreen} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
