/**
 * ConfirmDialog — cross-platform confirmation modal.
 * Replaces Alert.alert for history remove/clear (Activity 4).
 */
import React, { useMemo } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { FONTS, SPACING, RADIUS } from '../constants/theme';

const ConfirmDialog = ({
  visible,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  onConfirm,
  onCancel,
}) => {
  const { colors, shadows } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        overlay: {
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.45)',
          alignItems: 'center',
          justifyContent: 'center',
          padding: SPACING.xl,
        },
        card: {
          width: '100%',
          maxWidth: 340,
          backgroundColor: colors.surface,
          borderRadius: RADIUS.xl,
          padding: SPACING.xl,
          ...shadows.card,
        },
        title: {
          fontSize: FONTS.sizes.lg,
          fontWeight: '700',
          color: colors.text.primary,
          marginBottom: SPACING.sm,
        },
        message: {
          fontSize: FONTS.sizes.base,
          color: colors.text.secondary,
          lineHeight: 22,
          marginBottom: SPACING.xl,
        },
        actions: {
          flexDirection: 'row',
          justifyContent: 'flex-end',
          gap: SPACING.sm,
        },
        cancelBtn: {
          paddingHorizontal: SPACING.lg,
          height: 40,
          borderRadius: RADIUS.full,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.surfaceAlt,
        },
        cancelText: {
          fontSize: FONTS.sizes.sm,
          fontWeight: '600',
          color: colors.text.secondary,
        },
        confirmBtn: {
          paddingHorizontal: SPACING.lg,
          height: 40,
          borderRadius: RADIUS.full,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: destructive ? colors.error : colors.primary,
        },
        confirmText: {
          fontSize: FONTS.sizes.sm,
          fontWeight: '600',
          color: colors.text.white,
        },
      }),
    [colors, shadows, destructive]
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
      statusBarTranslucent
    >
      <Pressable style={styles.overlay} onPress={onCancel}>
        <Pressable style={styles.card} onPress={(e) => e.stopPropagation()}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onCancel} activeOpacity={0.7}>
              <Text style={styles.cancelText}>{cancelLabel}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm} activeOpacity={0.7}>
              <Text style={styles.confirmText}>{confirmLabel}</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default ConfirmDialog;
