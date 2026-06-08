// src/components/ThemeToggle.js
import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { FONTS, SPACING, RADIUS } from '../constants/theme';

const OPTIONS = [
  { id: 'light', icon: 'light-mode', label: 'Light' },
  { id: 'dark', icon: 'dark-mode', label: 'Dark' },
  { id: 'auto', icon: 'brightness-auto', label: 'Auto' },
];

const ThemeToggle = () => {
  const { mode, setThemeMode, colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flex: 1,
          padding: SPACING.base,
        },
        title: {
          fontSize: 15,
          fontWeight: '700',
          color: colors.text.primary,
          marginBottom: SPACING.md,
        },
        option: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: SPACING.md,
          padding: SPACING.md,
          borderRadius: RADIUS.lg,
          marginBottom: SPACING.sm,
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.border,
        },
        optionActive: {
          borderColor: colors.primary,
          backgroundColor: colors.surfaceAlt,
        },
        label: {
          flex: 1,
          fontSize: FONTS.sizes.base,
          fontWeight: '600',
          color: colors.text.primary,
        },
      }),
    [colors]
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Appearance</Text>
      {OPTIONS.map((opt) => {
        const active = mode === opt.id;
        return (
          <TouchableOpacity
            key={opt.id}
            style={[styles.option, active && styles.optionActive]}
            onPress={() => setThemeMode(opt.id)}
            activeOpacity={0.7}
          >
            <MaterialIcons
              name={opt.icon}
              size={22}
              color={active ? colors.primary : colors.text.muted}
            />
            <Text style={styles.label}>{opt.label}</Text>
            {active ? (
              <MaterialIcons name="check-circle" size={20} color={colors.primary} />
            ) : null}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default ThemeToggle;
