import { useMemo, type ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { paletteFor, type Palette } from '@/constants/theme';
import { useSettings } from '@/src/providers/SettingsProvider';

/**
 * Тема и режим для дальтоников превращаются в палитру здесь,
 * компоненты и экраны стилизуются функциями от палитры.
 */
export type ThemeContextValue = {
  palette: Palette;
  isDark: boolean;
};

export function useTheme(): ThemeContextValue {
  const { settings } = useSettings();
  return useMemo(() => {
    const palette = paletteFor(settings.theme, settings.colorMode);
    return { palette, isDark: palette.statusBar === 'light' };
  }, [settings.theme, settings.colorMode]);
}

/** Фон экрана без скролла — для корневой вёрстки. */
export function ThemedBackdrop({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const { palette } = useTheme();
  return <View style={[{ flex: 1, backgroundColor: palette.bg }, style]}>{children}</View>;
}
