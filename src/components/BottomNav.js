// src/components/BottomNav.js
import React, { useMemo } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';

const TABS = [
  { id: 'home', icon: 'home' },
  { id: 'search', icon: 'search' },
  { id: 'history', icon: 'history' },
  { id: 'settings', icon: 'settings' },
];

const BottomNav = ({ active = 'home', onPress }) => {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flexDirection: 'row',
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingBottom: insets.bottom || 8,
          paddingTop: 10,
          height: 60 + (insets.bottom || 8),
        },
        tab: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
        },
      }),
    [colors, insets.bottom]
  );

  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = active === tab.id;
        return (
          <TouchableOpacity
            key={tab.id}
            style={styles.tab}
            onPress={() => onPress?.(tab.id)}
            activeOpacity={0.7}
          >
            <MaterialIcons
              name={tab.icon}
              size={26}
              color={isActive ? colors.navActive : colors.navInactive}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default BottomNav;
