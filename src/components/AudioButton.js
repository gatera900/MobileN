/**
 * AudioButton — speaker control for pronunciation URLs (Activity 3).
 * Renders nothing when audioUrl is missing (API often omits audio).
 */
import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const AudioButton = ({
  audioUrl,
  onPress,
  onStop,
  isPlaying = false,
  isPaused = false,
  isActive = false,
  isLoading = false,
  size = 'medium',
  showStop = false,
  variant = 'default',
}) => {
  const { colors } = useTheme();

  if (!audioUrl) return null;

  const isHero = variant === 'hero';
  const isLarge = size === 'large';
  const sizePx = isLarge ? 40 : size === 'small' ? 32 : 36;
  const iconSize = isLarge ? 22 : 18;

  const getIconName = () => {
    if (isActive && isPlaying) return 'pause';
    if (isActive && isPaused) return 'play-arrow';
    return 'volume-up';
  };

  const bgColor = isHero
    ? colors.heroGlass
    : isActive
      ? colors.primary
      : colors.searchBg || colors.surfaceAlt;

  const iconColor = isHero || isActive ? colors.text.white : colors.primary;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.7}
        disabled={isLoading}
        style={[
          styles.button,
          {
            width: sizePx,
            height: sizePx,
            borderRadius: sizePx / 2,
            backgroundColor: bgColor,
          },
        ]}
      >
        {isLoading && isActive ? (
          <ActivityIndicator size="small" color={iconColor} />
        ) : (
          <MaterialIcons name={getIconName()} size={iconSize} color={iconColor} />
        )}
      </TouchableOpacity>
      {showStop && isActive && onStop ? (
        <TouchableOpacity
          onPress={onStop}
          activeOpacity={0.7}
          style={[
            styles.stopButton,
            {
              width: sizePx - 6,
              height: sizePx - 6,
              borderRadius: (sizePx - 6) / 2,
              backgroundColor: colors.errorLight,
            },
          ]}
        >
          <MaterialIcons name="stop" size={iconSize - 4} color={colors.error} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default AudioButton;
