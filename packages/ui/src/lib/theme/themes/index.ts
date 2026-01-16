import type { Theme } from '@/types/theme';
import { flexokiLightTheme } from './flexoki-light';
import { flexokiDarkTheme } from './flexoki-dark';
import { commercialBlueLightTheme } from './commercial-blue-light';

export const themes: Theme[] = [
  flexokiLightTheme,
  flexokiDarkTheme,
  commercialBlueLightTheme,
];

export {
  flexokiLightTheme,
  flexokiDarkTheme,
  commercialBlueLightTheme,
};

export function getThemeById(id: string): Theme | undefined {
  return themes.find(theme => theme.metadata.id === id);
}

export function getDefaultTheme(prefersDark: boolean): Theme {
  return prefersDark ? flexokiDarkTheme : commercialBlueLightTheme;
}
