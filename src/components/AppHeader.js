// src/components/AppHeader.js
import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useDrawerUI } from '../context/DrawerUIContext';
import { FONTS, SPACING } from '../constants/theme';

const AppHeader = ({ title, navigation }) => {
  const insets = useSafeAreaInsets();
  const { colors, toggleTheme, isDark } = useTheme();
  const { openDrawerTo } = useDrawerUI();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          backgroundColor: colors.headerBg,
          paddingTop: insets.top,
        },
        row: {
          flexDirection: 'row',
          alignItems: 'center',
          height: 56,
          paddingHorizontal: SPACING.base,
        },
        side: {
          width: 44,
          alignItems: 'center',
          justifyContent: 'center',
        },
        title: {
          flex: 1,
          fontSize: 17,
          fontWeight: '600',
          color: colors.text.onPurple,
          textAlign: 'center',
        },
      }),
    [colors, insets.top]
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.headerBg} />
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.side}
          onPress={() => {
            openDrawerTo('history');
            navigation.openDrawer();
          }}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          activeOpacity={0.7}
        >
          <MaterialIcons name="menu" size={24} color={colors.text.white} />
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <TouchableOpacity
          style={styles.side}
          onPress={toggleTheme}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          activeOpacity={0.7}
        >
          <MaterialIcons
            name={isDark ? 'light-mode' : 'dark-mode'}
            size={22}
            color={colors.text.white}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AppHeader;
