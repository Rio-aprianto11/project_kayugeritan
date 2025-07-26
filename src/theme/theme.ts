import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const customTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#007AFF', // ganti dengan warna utamamu
    secondary: '#FFD700',
    background: '#FFFFFF',
    surface: '#F4F4F4',
    text: '#000000',
  },
};
