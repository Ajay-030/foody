// ─── Theme constants ──────────────────────────────────────────────────────────
export const COLORS = {
  primary: '#F97316',       // Vibrant orange (food brand)
  primaryDark: '#EA580C',
  secondary: '#8B5CF6',     // Purple accent
  accent: '#10B981',        // Emerald green (success)
  background: '#0F172A',    // Deep navy dark bg
  card: '#1E293B',
  cardLight: '#334155',
  text: '#F8FAFC',
  subtext: '#CBD5E1',
  muted: '#64748B',
  danger: '#EF4444',
  success: '#10B981',
  warning: '#FBBF24',
  border: '#334155',
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(15,23,42,0.85)',
  glass: 'rgba(255,255,255,0.08)',
  glassBorder: 'rgba(255,255,255,0.15)',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FONT_SIZE = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 18,
  xl: 22,
  xxl: 28,
  xxxl: 36,
};

export const BORDER_RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 999,
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  glow: {
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
};

// Backward-compat alias
export const SHADOW = SHADOWS.medium;
