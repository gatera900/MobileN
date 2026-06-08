/**
 * ThemeContext — light / dark / auto mode with AsyncStorage persistence.
 * Resolves to lightTheme or darkTheme tokens from constants/theme.js.
 */
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightTheme, darkTheme } from '../constants/theme';

const THEME_STORAGE_KEY = 'themeMode';
const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const systemScheme = useColorScheme();
  const [mode, setMode] = useState('light');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const stored = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (stored === 'light' || stored === 'dark' || stored === 'auto') {
          setMode(stored);
        }
      } catch (e) {
        console.error('Failed to load theme', e);
      } finally {
        setReady(true);
      }
    };
    load();
  }, []);

  const setThemeMode = useCallback(async (next) => {
    setMode(next);
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, next);
    } catch (e) {
      console.error('Failed to save theme', e);
    }
  }, []);

  const isDark = mode === 'auto' ? systemScheme === 'dark' : mode === 'dark';
  const theme = isDark ? darkTheme : lightTheme;

  const toggleTheme = useCallback(() => {
    setThemeMode(isDark ? 'light' : 'dark');
  }, [isDark, setThemeMode]);

  const value = useMemo(
    () => ({
      mode,
      setThemeMode,
      toggleTheme,
      isDark,
      colors: theme.colors,
      shadows: theme.shadows,
      statusBarStyle: isDark ? 'light' : 'dark',
      ready,
    }),
    [mode, setThemeMode, toggleTheme, isDark, theme, ready]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};
