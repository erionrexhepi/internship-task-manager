/**
 * Central design tokens for the app.
 * Keeping colors, spacing and type in one place keeps the UI
 * consistent and makes restyling a single-file change.
 */

export const colors = {
  primary: '#4F46E5',
  primaryDark: '#4338CA',
  primaryLight: '#EEF2FF',

  background: '#F7F8FA',
  surface: '#FFFFFF',

  textPrimary: '#111827',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',

  border: '#E5E7EB',

  success: '#10B981',
  successLight: '#ECFDF5',

  danger: '#EF4444',
  dangerLight: '#FEF2F2',

  white: '#FFFFFF',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 999,
};

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
};

export const theme = { colors, spacing, radius, fontSize };
export type Theme = typeof theme;
