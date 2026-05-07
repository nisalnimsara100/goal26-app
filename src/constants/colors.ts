export const Colors = {
  // Backgrounds
  black: '#020617',
  surface: '#0F172A',
  surfaceAlt: '#1E293B',
  navyDeep: '#050B18',
  cardBg: 'rgba(30, 41, 59, 0.5)', // Translucent Navy for glass effect
  
  // Borders
  border: 'rgba(255, 255, 255, 0.08)',
  borderActive: '#3B82F6',

  // Brand Blues (Vibrant & Premium)
  brand: '#3B82F6',
  brandLight: '#60A5FA',
  brandGlow: '#2563EB',

  // Accents
  teal: '#2DD4BF',
  amber: '#F59E0B',
  red: '#EF4444',

  // Text
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  white: '#FFFFFF',

  // Gradient stops
  gradientStart: '#1E3A8A', // Deep Blue
  gradientMid: '#1E40AF',   // Medium Blue
  gradientEnd: '#3B82F6',   // Bright Blue
} as const;

export type ColorKey = keyof typeof Colors;
