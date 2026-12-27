import { Platform, TextStyle, ViewStyle } from 'react-native';

/**
 * MediTrack Design System
 * Midnight Navy / Indigo & Soft Lavender-Ice palette matching the app theme reference.
 */
export const Palette = {
  // Brand Primary (kept under existing keys so no feature files need changes)
  teal900: '#0D123D',
  teal800: '#101648',
  teal700: '#141B56',
  teal600: '#1A2266', // Primary brand color (deep midnight navy-indigo)
  teal500: '#273382', // Secondary royal indigo highlight
  teal400: '#4957A8',
  teal300: '#7E8AD1',
  teal200: '#C5CDEE',
  teal100: '#DCE2F7',
  teal50: '#E8ECFA',

  // Neutrals (cool lavender-tinted slates)
  white: '#FFFFFF',
  slate25: '#F6F8FE',
  slate50: '#ECEFFA', // Main app canvas background
  slate100: '#E2E7F6',
  slate200: '#D1D8EE', // Subtle borders & dividers
  slate300: '#B8C1DF',
  slate400: '#8E97BA',
  slate500: '#646E94',
  slate600: '#434D73',
  slate700: '#2C355C',
  slate800: '#1B224B',
  slate900: '#121842', // Primary text

  // Semantic accents (soft pastel cards inspired by reference)
  emerald600: '#16796E',
  emerald500: '#289D8F',
  emerald100: '#E2F4F1',

  amber600: '#9A6310',
  amber500: '#E2A336',
  amber100: '#FEF2D6',

  sky600: '#24469A',
  sky500: '#3D68C8',
  sky100: '#E4ECFD',

  rose600: '#B43242',
  rose500: '#DC4C5E',
  rose100: '#FCECEF',

  violet600: '#544AA6',
  violet100: '#ECEAFB',
} as const;

export const Colors = {
  primary: Palette.teal600,
  primaryLight: Palette.teal500,
  primaryDark: Palette.teal800,
  primarySoft: Palette.teal50,
  primaryBorder: Palette.teal200,

  background: Palette.slate50,
  surface: Palette.white,
  surfaceMuted: Palette.slate25,
  surfaceTint: Palette.teal50,

  text: Palette.slate900,
  textSecondary: Palette.slate600,
  textMuted: Palette.slate500,
  textSubtle: Palette.slate400,
  textOnPrimary: Palette.white,

  border: Palette.slate200,
  borderLight: Palette.slate100,
  borderFocus: Palette.teal500,

  success: Palette.emerald600,
  successDot: Palette.emerald500,
  successSoft: Palette.emerald100,

  warning: Palette.amber600,
  warningDot: Palette.amber500,
  warningSoft: Palette.amber100,

  info: Palette.sky600,
  infoDot: Palette.sky500,
  infoSoft: Palette.sky100,

  danger: Palette.rose600,
  dangerDot: Palette.rose500,
  dangerSoft: Palette.rose100,

  neutral: Palette.slate600,
  neutralDot: Palette.slate400,
  neutralSoft: Palette.slate100,

  vital: {
    heartRate: { accent: Palette.rose500, soft: Palette.rose100, text: Palette.rose600 },
    bloodPressure: { accent: Palette.sky500, soft: Palette.sky100, text: Palette.sky600 },
    glucose: { accent: Palette.amber500, soft: Palette.amber100, text: Palette.amber600 },
    weight: { accent: Palette.violet600, soft: Palette.violet100, text: Palette.violet600 },
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

export const Radii = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const Typography: Record<string, TextStyle> = {
  display: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '700',
    letterSpacing: -0.6,
    color: Colors.text,
  },
  title: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
    letterSpacing: -0.4,
    color: Colors.text,
  },
  heading: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    letterSpacing: -0.2,
    color: Colors.text,
  },
  subheading: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '600',
    color: Colors.text,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400',
    color: Colors.textSecondary,
  },
  bodyMedium: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: Colors.text,
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400',
    color: Colors.textMuted,
  },
  label: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
    color: Colors.textSecondary,
  },
  micro: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '600',
    letterSpacing: 0.3,
    color: Colors.textMuted,
  },
};

const cardShadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#121842',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
  },
  android: {
    elevation: 2,
  },
  default: {
    shadowColor: '#121842',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
  },
}) as ViewStyle;

const elevatedShadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#141B56',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
  },
  android: {
    elevation: 6,
  },
  default: {
    shadowColor: '#141B56',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
  },
}) as ViewStyle;

const tabBarShadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#121842',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
  },
  android: {
    elevation: 10,
  },
  default: {
    shadowColor: '#121842',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
  },
}) as ViewStyle;

export const Shadows = {
  card: cardShadow,
  elevated: elevatedShadow,
  tabBar: tabBarShadow,
};

export const Layout = {
  maxContentWidth: 680,
  tabBarHeight: 72,
};
