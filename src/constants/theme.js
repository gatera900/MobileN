/**
 * Design tokens — single source of truth for colors, spacing, typography.
 * Used by ThemeContext (light/dark) and inline StyleSheet.create across screens.
 * Primary brand: #7B6EF6
 */

export const POS_BADGE = {
  noun: { bg: '#EDE9FD', text: '#7B6EF6' },
  verb: { bg: '#E8F8F2', text: '#2CB67D' },
  adjective: { bg: '#FDEEF1', text: '#FF6584' },
  adverb: { bg: '#FEF3E8', text: '#F5922F' },
  default: { bg: '#F0F0F7', text: '#6B6B8A' },
};

const lightColors = {
  primary: '#7B6EF6',
  primaryDark: '#5A4FD1',
  primaryLight: '#A89AF9',
  background: '#F7F7FB',
  surface: '#FFFFFF',
  surfaceAlt: '#F0EFFE',
  surface2: '#F0EFFE',
  headerBg: '#7B6EF6',
  searchBg: '#F0EFFE',
  error: '#FF6584',
  errorLight: '#FDEEF1',
  success: '#2CB67D',
  successLight: '#E8F8F2',
  warning: '#F5922F',
  warningLight: '#FEF3E8',
  newBadge: '#FF6584',
  accent: '#FF6584',
  text: {
    primary: '#1A1A2E',
    secondary: '#6B6B8A',
    muted: '#ABABC4',
    white: '#FFFFFF',
    onPurple: '#FFFFFF',
    light: 'rgba(255,255,255,0.75)',
  },
  border: '#E8E8F0',
  divider: '#F0F0F7',
  overlay: 'rgba(123,110,246,0.08)',
  heroGlass: 'rgba(255,255,255,0.2)',
  drawerOverlay: 'rgba(26,26,46,0.35)',
  navActive: '#7B6EF6',
  navInactive: '#ABABC4',
  tag: { bg: '#F0EFFE', text: '#7B6EF6' },
};

const darkColors = {
  primary: '#9B8FFF',
  primaryDark: '#7B6EF6',
  primaryLight: '#B8AEFF',
  background: '#12111A',
  surface: '#1E1D2B',
  surfaceAlt: '#252438',
  surface2: '#252438',
  headerBg: '#5A4FD1',
  searchBg: '#252438',
  error: '#FF6584',
  errorLight: '#3D2230',
  success: '#2CB67D',
  successLight: '#1A3028',
  warning: '#F5922F',
  warningLight: '#3D2E1A',
  newBadge: '#FF6584',
  accent: '#FF6584',
  text: {
    primary: '#F0F0F8',
    secondary: '#A8A8C0',
    muted: '#6B6B8A',
    white: '#FFFFFF',
    onPurple: '#FFFFFF',
    light: 'rgba(255,255,255,0.75)',
  },
  border: '#2E2D42',
  divider: '#252438',
  overlay: 'rgba(155,143,255,0.12)',
  heroGlass: 'rgba(255,255,255,0.15)',
  drawerOverlay: 'rgba(0,0,0,0.55)',
  navActive: '#9B8FFF',
  navInactive: '#6B6B8A',
  tag: { bg: '#252438', text: '#9B8FFF' },
};

export const buildShadows = (isDark = false) => ({
  card: {
    shadowColor: isDark ? '#000' : '#7B6EF6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: isDark ? 0.25 : 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  button: {
    shadowColor: '#7B6EF6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: isDark ? 0.2 : 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
});

export const FONTS = {
  sizes: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 17,
    lg: 20,
    xl: 24,
    xxl: 30,
    display: 34,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const RADIUS = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  full: 999,
};

export const lightTheme = {
  colors: lightColors,
  shadows: buildShadows(false),
  isDark: false,
};

export const darkTheme = {
  colors: darkColors,
  shadows: buildShadows(true),
  isDark: true,
};

// Legacy exports for any unchanged imports
export const COLORS = lightColors;
export const SHADOWS = buildShadows(false);
