export const theme = {
  colors: {
    primary: '#0C831F', // Darker Grocery Green from screenshot
    secondary: '#FF9800',
    background: '#F5F7F9',
    surface: '#FFFFFF',
    text: {
      primary: '#1A1A1A',
      secondary: '#666666',
      muted: '#999999',
      inverse: '#FFFFFF',
      success: '#0C831F',
      link: '#2563EB',
    },
    border: '#E8E8E8',
    error: '#FF5252',
    success: '#0C831F',
    shadow: '#000000',
    banner: '#E8F3FF', // Light blue for savings banner in cart
    badge: '#2563EB', // Blue for "11% OFF" badge
    cardBg: '#F9F9F9',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
    full: 999,
  },
  typography: {
    fontSizes: {
      xs: 10,
      sm: 12,
      md: 14,
      lg: 16,
      xl: 18,
      xxl: 20,
      xxxl: 24,
    },
    fontWeights: {
      regular: '400' as const,
      medium: '500' as const,
      semibold: '600' as const,
      bold: '700' as const,
    },
  },
  shadows: {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
  }
};
