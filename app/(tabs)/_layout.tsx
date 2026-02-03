import useTheme from '@/hooks/UseTheme';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

const TabsLayout = () => {
    const { isLight } = useTheme();
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: "#629afaff",
                tabBarInactiveTintColor: "#888888",
                tabBarStyle: { backgroundColor: isLight ? "#f7f7f7ff" : "#1b1b1bff", borderTopWidth: 0 },
                tabBarLabelStyle: { fontSize: 12, fontWeight: '500' },
                headerShown: false,
            }}
        >
            <Tabs.Screen
                name="settings"
                options={{
                    title: 'Settings',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='settings' size={size} color={color} />
                    )
                }}
            />

            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='home' size={size} color={color} />
                    )
                }}
            />

            <Tabs.Screen
                name="trainer"
                options={{
                    title: 'Trainer',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='chatbubbles' size={size} color={color} />
                    )
                }}
            />

            <Tabs.Screen
                name="history"
                options={{
                    title: 'History',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='time' size={size} color={color} />
                    )
                }}
            />
        </Tabs>
    )
}

export default TabsLayout