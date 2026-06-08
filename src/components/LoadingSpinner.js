// src/components/LoadingSpinner.js
import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { FONTS, SPACING } from '../constants/theme';

const LoadingSpinner = ({ message = 'Looking up word...' }) => {
  const { colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingVertical: SPACING.xxxl,
          backgroundColor: colors.background,
        },
        message: {
          fontSize: FONTS.sizes.base,
          color: colors.text.secondary,
          marginTop: SPACING.lg,
          textAlign: 'center',
        },
      }),
    [colors]
  );

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

export default LoadingSpinner;
