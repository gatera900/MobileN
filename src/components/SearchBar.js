// src/components/SearchBar.js
import React, { useRef, useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { FONTS, SPACING, RADIUS } from '../constants/theme';

const SearchBar = ({
  value,
  onChangeText,
  onSearch,
  loading = false,
  placeholder = 'Search for a word...',
  autoFocus = false,
}) => {
  const { colors, shadows } = useTheme();
  const inputRef = useRef(null);
  const [focused, setFocused] = useState(false);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        wrapper: {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.searchBg,
          borderRadius: RADIUS.md,
          paddingLeft: SPACING.md,
          paddingRight: SPACING.sm,
          height: 44,
        },
        wrapperFocused: {
          borderWidth: 1.5,
          borderColor: colors.primary,
        },
        iconLeft: { marginRight: SPACING.sm },
        input: {
          flex: 1,
          fontSize: FONTS.sizes.base,
          color: colors.text.primary,
          height: '100%',
        },
        clearBtn: { padding: SPACING.xs, marginRight: SPACING.xs },
        goBtn: {
          backgroundColor: colors.primary,
          borderRadius: 8,
          width: 40,
          height: 30,
          alignItems: 'center',
          justifyContent: 'center',
          ...shadows.button,
        },
        goBtnDisabled: { opacity: 0.6 },
        goText: {
          color: colors.text.white,
          fontSize: 13,
          fontWeight: '600',
        },
      }),
    [colors, shadows]
  );

  const handleSearch = () => {
    Keyboard.dismiss();
    onSearch(value);
  };

  const handleClear = () => {
    onChangeText('');
    inputRef.current?.focus();
  };

  return (
    <View style={[styles.wrapper, focused && styles.wrapperFocused]}>
      <View style={styles.iconLeft}>
        <MaterialIcons name="search" size={20} color={colors.primary} />
      </View>
      <TextInput
        ref={inputRef}
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.text.muted}
        returnKeyType="go"
        onSubmitEditing={handleSearch}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoCapitalize="none"
        autoCorrect={false}
        autoFocus={autoFocus}
        editable={!loading}
      />
      {value.length > 0 && !loading ? (
        <TouchableOpacity style={styles.clearBtn} onPress={handleClear} activeOpacity={0.7}>
          <MaterialIcons name="close" size={16} color={colors.text.muted} />
        </TouchableOpacity>
      ) : null}
      <TouchableOpacity
        onPress={handleSearch}
        disabled={loading}
        activeOpacity={0.7}
        style={[styles.goBtn, loading && styles.goBtnDisabled]}
      >
        {loading ? (
          <ActivityIndicator size="small" color={colors.text.white} />
        ) : (
          <Text style={styles.goText}>Go</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;
