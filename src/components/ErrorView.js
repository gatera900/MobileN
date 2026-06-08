/**
 * ErrorView — shared error UI on Home (banner) and WordDetail (full screen).
 * Expects error objects from getErrorInfo() or validateSearchInput().
 */
import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { FONTS, SPACING, RADIUS } from '../constants/theme';

const ERROR_CONFIG = {
  notFound: { icon: 'search-off', color: '#7B6EF6' },
  network: { icon: 'wifi-off', color: '#FF6584' },
  validation: { icon: 'edit', color: '#7B6EF6' },
  error: { icon: 'error-outline', color: '#FF6584' },
  server: { icon: 'cloud-off', color: '#6B6B8A' },
};

const ErrorView = ({ error, onRetry, word }) => {
  const { colors, shadows } = useTheme();
  const config = ERROR_CONFIG[error?.type] || ERROR_CONFIG.error;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: SPACING.base,
          backgroundColor: colors.background,
        },
        card: {
          padding: SPACING.xl,
          alignItems: 'center',
          width: '100%',
          maxWidth: 380,
          backgroundColor: colors.surface,
          borderRadius: RADIUS.xl,
          ...shadows.card,
        },
        iconCircle: {
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: colors.tag?.bg || colors.overlay,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: SPACING.lg,
        },
        title: {
          fontSize: 20,
          fontWeight: '700',
          color: colors.text.primary,
          marginBottom: SPACING.sm,
          textAlign: 'center',
        },
        wordBadge: {
          backgroundColor: colors.tag?.bg || colors.overlay,
          paddingHorizontal: SPACING.md,
          paddingVertical: SPACING.xs,
          borderRadius: RADIUS.full,
          marginBottom: SPACING.md,
        },
        wordBadgeText: {
          fontSize: FONTS.sizes.base,
          color: colors.tag?.text || colors.primary,
          fontWeight: '600',
          fontStyle: 'italic',
        },
        message: {
          fontSize: FONTS.sizes.base,
          color: colors.text.secondary,
          textAlign: 'center',
          lineHeight: 22,
          marginBottom: SPACING.xl,
        },
        retryButton: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: SPACING.xs,
          backgroundColor: colors.primary,
          paddingHorizontal: SPACING.xl,
          height: 46,
          borderRadius: RADIUS.full,
          ...shadows.button,
        },
        retryText: {
          fontSize: FONTS.sizes.base,
          fontWeight: '600',
          color: colors.text.white,
        },
      }),
    [colors, shadows]
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.iconCircle}>
          <MaterialIcons name={config.icon} size={40} color={config.color} />
        </View>
        <Text style={styles.title}>{error?.title || 'Error'}</Text>
        {word ? (
          <View style={styles.wordBadge}>
            <Text style={styles.wordBadgeText}>"{word}"</Text>
          </View>
        ) : null}
        <Text style={styles.message}>{error?.message || 'Something went wrong.'}</Text>
        {onRetry ? (
          <TouchableOpacity onPress={onRetry} activeOpacity={0.7} style={styles.retryButton}>
            <MaterialIcons name="refresh" size={18} color={colors.text.white} />
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

export default ErrorView;
