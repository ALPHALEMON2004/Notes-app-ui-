import { ColorSchemeName } from 'react-native';

export const CherryBlossomTheme = {
  light: {
    // Cherry blossom pink palette
    primary: '#FFB7C5', // Soft cherry pink
    primaryDark: '#FF9AB5', // Darker cherry pink
    primaryLight: '#FFD4E0', // Light cherry pink
    accent: '#E04B6B', // Deep rose
    
    // Background colors
    background: '#FFFBFC', // Very light pink-white
    surface: '#FFFFFF', // Pure white
    cardBackground: '#FFF8FA', // Soft pink background
    
    // Text colors
    text: '#2C3E50', // Dark grey-blue
    textSecondary: '#7F8C8D', // Light grey
    textTertiary: '#BDC3C7', // Lighter grey
    
    // Accent colors
    success: '#27AE60',
    warning: '#F39C12',
    error: '#E74C3C',
    
    // Borders
    border: '#F0D4DF', // Light pink border
  },
  dark: {
    // Cherry blossom dark theme
    primary: '#E04B6B', // Deep rose
    primaryDark: '#B8385C', // Darker rose
    primaryLight: '#FF9AB5', // Lighter rose
    accent: '#FFB7C5', // Soft cherry pink
    
    // Background colors
    background: '#1A1A1E', // Very dark background
    surface: '#2D2D31', // Dark surface
    cardBackground: '#383840', // Slightly lighter card
    
    // Text colors
    text: '#F5F5F7', // Off-white
    textSecondary: '#B5B5BA', // Light grey
    textTertiary: '#808085', // Medium grey
    
    // Accent colors
    success: '#2ECC71',
    warning: '#F1C40F',
    error: '#E74C3C',
    
    // Borders
    border: '#4A3D45', // Dark rose border
  },
};

export type Colors = typeof CherryBlossomTheme.light;

export const getThemeColors = (colorScheme: ColorSchemeName): Colors => {
  return colorScheme === 'dark' ? CherryBlossomTheme.dark : CherryBlossomTheme.light;
};
