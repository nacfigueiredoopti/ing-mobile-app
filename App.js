import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { OptimizelyProvider, createInstance, enums } from '@optimizely/react-sdk';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import DashboardScreen from './src/screens/DashboardScreen';
import AccountsScreen from './src/screens/AccountsScreen';
import TransferScreen from './src/screens/TransferScreen';
import SavingsScreen from './src/screens/SavingsScreen';
import { optimizelyConfig } from './src/config/optimizely.config';
import { theme } from './src/config/theme';

const Tab = createBottomTabNavigator();

// Create Optimizely instance
const optimizely = createInstance({
  sdkKey: optimizelyConfig.sdkKey,
  datafileOptions: optimizelyConfig.datafileOptions,
});

export default function App() {
  const [updateKey, setUpdateKey] = useState(0);

  useEffect(() => {
    // Listen for datafile updates
    const onUpdate = () => {
      console.log('🔄 Optimizely datafile updated! Feature flags will refresh.');
      setUpdateKey((prev) => prev + 1);
    };

    // Listen for initial ready state
    const onReady = () => {
      console.log('✅ Optimizely SDK ready');
      setUpdateKey((prev) => prev + 1);
    };

    // Subscribe to update events
    optimizely.onReady().then(onReady);

    const notificationType =
      enums?.NOTIFICATION_TYPES?.OPTIMIZELY_CONFIG_UPDATE ||
      'OPTIMIZELY_CONFIG_UPDATE';

    const listenerId = optimizely.notificationCenter?.addNotificationListener(
      notificationType,
      onUpdate
    );

    console.log('👂 Listening for Optimizely config updates...');

    // Cleanup
    return () => {
      if (listenerId && optimizely.notificationCenter) {
        optimizely.notificationCenter.removeNotificationListener(listenerId);
      }
    };
  }, []);

  return (
    <OptimizelyProvider
      optimizely={optimizely}
      user={{ id: 'demo-user-123' }}
      key={updateKey}
    >
      <NavigationContainer>
        <StatusBar style="dark" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;

              if (route.name === 'Home') {
                iconName = focused ? 'home' : 'home-outline';
              } else if (route.name === 'Accounts') {
                iconName = focused ? 'wallet' : 'wallet-outline';
              } else if (route.name === 'Transfer') {
                iconName = focused ? 'swap-horizontal' : 'swap-horizontal-outline';
              } else if (route.name === 'Savings') {
                iconName = focused ? 'trophy' : 'trophy-outline';
              }

              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: theme.colors.primary,
            tabBarInactiveTintColor: theme.colors.text.secondary,
            headerStyle: {
              backgroundColor: theme.colors.white,
            },
            headerTitleStyle: {
              fontWeight: 'bold',
              color: theme.colors.primary,
            },
            tabBarStyle: {
              backgroundColor: theme.colors.white,
              borderTopColor: '#E0E0E0',
              borderTopWidth: 1,
            },
          })}
        >
          <Tab.Screen
            name="Home"
            component={DashboardScreen}
            options={{ title: 'ING Banking' }}
          />
          <Tab.Screen
            name="Accounts"
            component={AccountsScreen}
            options={{ title: 'My Accounts' }}
          />
          <Tab.Screen
            name="Transfer"
            component={TransferScreen}
            options={{ title: 'Transfer Money' }}
          />
          <Tab.Screen
            name="Savings"
            component={SavingsScreen}
            options={{ title: 'Savings Goals' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </OptimizelyProvider>
  );
}
