/**
 * App entry — provider hierarchy (outer → inner):
 *
 *   GestureHandlerRootView → SafeAreaProvider → ThemeProvider
 *     → DictionaryProvider → DrawerUIProvider → AppNavigator
 *
 * gesture-handler must be imported first (drawer + touchables).
 */
import 'react-native-gesture-handler';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';

import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { DictionaryProvider } from './src/context/DictionaryContext';
import { DrawerUIProvider } from './src/context/DrawerUIContext';
import AppNavigator from './src/navigation/AppNavigator';

const AppContent = () => {
  const { statusBarStyle, colors } = useTheme();

  return (
    <>
      <StatusBar style={statusBarStyle} backgroundColor={colors.background} />
      <DictionaryProvider>
        <DrawerUIProvider>
          <AppNavigator />
        </DrawerUIProvider>
      </DictionaryProvider>
    </>
  );
};

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
