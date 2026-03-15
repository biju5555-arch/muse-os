import { Platform, TextStyle } from 'react-native';

const fontFamily = Platform.select({
  ios: 'System',
  android: 'Roboto',
  web: "'Segoe UI', system-ui, -apple-system, sans-serif",
  default: 'System',
});

export const typography = {
  h1: {
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 32,
    fontFamily,
  } as TextStyle,
  h2: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
    fontFamily,
  } as TextStyle,
  h3: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
    fontFamily,
  } as TextStyle,
  body: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 24,
    fontFamily,
  } as TextStyle,
  bodySmall: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 20,
    fontFamily,
  } as TextStyle,
  caption: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    fontFamily,
  } as TextStyle,
  label: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
    fontFamily,
  } as TextStyle,
  button: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
    fontFamily,
  } as TextStyle,
} as const;
