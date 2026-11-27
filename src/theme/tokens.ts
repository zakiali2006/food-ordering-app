// App color palette and theme settings
export const COLORS = {
  primary: '#FA4A0C',
  primaryDark: '#D43803',
  primaryLight: '#FF6B35',
  primarySoft: '#FFF4EE',
  primaryAlpha: 'rgba(250, 74, 12, 0.12)',

  background: '#F2F2F2',
  surface: '#FFFFFF',
  surfaceSecondary: '#EFEEEE',

  textPrimary: '#000000',
  textSecondary: '#4A4A4A',
  textMuted: '#9A9A9D',
  textPlaceholder: '#BDBDBD',

  border: '#E4E4E4',
  borderLight: '#F0F0F0',

  success: '#27AE60',
  danger: '#DF2C2C',

  // payment method badge colors
  cardOrange: '#F47B0A',
  bankPink: '#EB4796',
  paypalBlue: '#003087',

  shadowColor: '#393939',
};

export const TYPOGRAPHY = {
  h1: { fontSize: 34, fontWeight: '800' as const },
  h2: { fontSize: 24, fontWeight: '700' as const },
  h3: { fontSize: 20, fontWeight: '700' as const },
  title: { fontSize: 17, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const },
  bodyMedium: { fontSize: 15, fontWeight: '500' as const },
  caption: { fontSize: 13, fontWeight: '400' as const },
  captionMedium: { fontSize: 13, fontWeight: '600' as const },
  price: { fontSize: 16, fontWeight: '700' as const },
};

export const RADIUS = {
  sm: 10,
  md: 16,
  lg: 24,
  xl: 30,
  pill: 999,
};

export const SHADOWS = {
  light: {
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  card: {
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  floating: {
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 6,
  },
  foodImage: {
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
};

// helper to format numbers as currency string
export function formatCurrency(amount: number): string {
  if (!amount || isNaN(amount)) return '₦0';
  return '₦' + Math.round(amount).toLocaleString();
}
