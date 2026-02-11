import 'react-native-gesture-handler';
import "./src/theme/global.css";
import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { View, I18nManager } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from './src/store/useThemeStore';
import { colorScheme } from 'nativewind';
import AppNavigator from './src/navigation/AppNavigator';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import './src/i18n';

export default function App() {
  const { isDarkMode } = useThemeStore();
  const { i18n } = useTranslation();
  const [isNavigationReady, setIsNavigationReady] = useState(false);

  useEffect(() => {
    colorScheme.set(isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    const isRTL = i18n.language === 'ar';
    if (I18nManager.isRTL !== isRTL) {
      I18nManager.forceRTL(isRTL);
    }
  }, [i18n.language]);

  // Use standard React Navigation themes to ensure context consistency
  const navigationTheme = isDarkMode ? DarkTheme : DefaultTheme;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <View style={{ flex: 1, backgroundColor: isDarkMode ? '#071033' : '#ffffff' }}>
          <NavigationContainer
            theme={navigationTheme}
            onReady={() => setIsNavigationReady(true)}
          >
            {/* Only render navigator when container is ready to avoid context race conditions */}
            <AppNavigator />
          </NavigationContainer>
          <StatusBar style={isDarkMode ? 'light' : 'dark'} />
        </View>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
