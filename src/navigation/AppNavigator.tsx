import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LayoutDashboard, Users, CalendarCheck, CreditCard, Settings } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Platform, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import DashboardScreen from '../screens/DashboardScreen';
import StudentsScreen from '../screens/StudentsScreen';
import AttendanceScreen from '../screens/AttendanceScreen';
import PaymentsScreen from '../screens/PaymentsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { useThemeStore } from '../store/useThemeStore';

const Tab = createBottomTabNavigator();


export default function AppNavigator() {
    const { t } = useTranslation();
    const { isDarkMode } = useThemeStore();
    const insets = useSafeAreaInsets();

    const bgColor = isDarkMode ? '#071033' : '#ffffff';
    const activeColor = '#6b21a8';
    const inactiveColor = isDarkMode ? 'rgba(255,255,255,0.3)' : 'rgba(11, 36, 71, 0.3)';

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: bgColor,
                    borderTopWidth: 1,
                    borderTopColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                    elevation: 0,
                    height: (Platform.OS === 'ios' ? 60 : 80) + insets.bottom,
                    paddingBottom: insets.bottom + 10,
                    paddingTop: 10,
                },
                tabBarActiveTintColor: activeColor,
                tabBarInactiveTintColor: inactiveColor,
                tabBarLabelStyle: {
                    fontWeight: 'bold',
                    fontSize: 10,
                    marginTop: 4,
                }
            })}
        >
            <Tab.Screen
                name="Dashboard"
                component={DashboardScreen}
                options={{
                    tabBarLabel: t('dashboard'),
                    tabBarIcon: ({ color, size }) => <LayoutDashboard color={color} size={size} strokeWidth={2.5} />,
                }}
            />
            <Tab.Screen
                name="Students"
                component={StudentsScreen}
                options={{
                    tabBarLabel: t('students'),
                    tabBarIcon: ({ color, size }) => <Users color={color} size={size} strokeWidth={2.5} />,
                }}
            />
            <Tab.Screen
                name="Attendance"
                component={AttendanceScreen}
                options={{
                    tabBarLabel: t('attendance'),
                    tabBarIcon: ({ color, size }) => <CalendarCheck color={color} size={size} strokeWidth={2.5} />,
                }}
            />
            <Tab.Screen
                name="Payments"
                component={PaymentsScreen}
                options={{
                    tabBarLabel: t('payments'),
                    tabBarIcon: ({ color, size }) => <CreditCard color={color} size={size} strokeWidth={2.5} />,
                }}
            />
            <Tab.Screen
                name="Settings"
                component={SettingsScreen}
                options={{
                    tabBarLabel: t('settings'),
                    tabBarIcon: ({ color, size }) => <Settings color={color} size={size} strokeWidth={2.5} />,
                }}
            />
        </Tab.Navigator>
    );
}
