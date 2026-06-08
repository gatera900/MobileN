/**
 * Navigation structure:
 *
 *   Drawer ("Main")
 *     └── Stack
 *           ├── Home        — search & browse
 *           └── WordDetail  — definitions, audio, errors
 *
 * Drawer hosts history/settings (DrawerContent). Nested routes use:
 *   navigation.navigate('Main', { screen: 'WordDetail' })
 */
import React, { useMemo } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { StatusBar } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import WordDetailScreen from '../screens/WordDetailScreen';
import DrawerContent from '../components/DrawerContent';
import AppHeader from '../components/AppHeader';
import { useTheme } from '../context/ThemeContext';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

const MainStack = () => {
  const { colors } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="WordDetail" component={WordDetailScreen} />
    </Stack.Navigator>
  );
};

const AppNavigator = () => {
  const { isDark, colors } = useTheme();

  const navigationTheme = useMemo(() => {
    const base = isDark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.text.primary,
        border: colors.border,
        notification: colors.accent,
      },
    };
  }, [isDark, colors]);

  return (
    <NavigationContainer theme={navigationTheme}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.headerBg}
      />
      <Drawer.Navigator
        drawerContent={(props) => <DrawerContent {...props} />}
        screenOptions={({ route }) => ({
          headerShown: true,
          header: ({ navigation }) => {
            // Drawer wraps the stack — read nested route to pick header title
            const title =
              route.state?.routes[route.state.index]?.name === 'WordDetail'
                ? 'Word Details'
                : 'LexiTech Dictionary';
            return <AppHeader title={title} navigation={navigation} />;
          },
          drawerStyle: {
            width: '82%',
            backgroundColor: colors.background,
          },
          overlayColor: colors.drawerOverlay,
          swipeEnabled: true,
          swipeEdgeWidth: 50,
        })}
      >
        <Drawer.Screen name="Main" component={MainStack} options={{ drawerLabel: 'Home' }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
