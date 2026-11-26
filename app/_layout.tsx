import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo } from 'react';
import 'react-native-reanimated';

import { paletteFor } from '@/constants/theme';
import { SettingsProvider, useSettings } from '@/src/providers/SettingsProvider';
import { useT } from '@/src/providers/LocaleProvider';
import { AuthGate } from '@/components/AuthGate';
import { useAppStore } from '@/src/store/useAppStore';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  anchor: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <SettingsProvider>
      <RootNavigation />
    </SettingsProvider>
  );
}

function RootNavigation() {
  const { settings, hydrated } = useSettings();
  const { t } = useT();
  const hydrateProgress = useAppStore((s) => s.hydrateProgress);
  const syncAgeGroup = useAppStore((s) => s.syncAgeGroup);

  useEffect(() => {
    SplashScreen.hideAsync();
    hydrateProgress();
  }, [hydrateProgress]);

  // Стор не сохраняет сценарий: после перезагрузки приводим его к
  // сохранённому режиму (детский / подростковый).
  useEffect(() => {
    if (hydrated) syncAgeGroup(settings.ageGroup);
  }, [hydrated, settings.ageGroup, syncAgeGroup]);

  const palette = useMemo(
    () => paletteFor(settings.theme, settings.colorMode),
    [settings.theme, settings.colorMode]
  );

  const navTheme = useMemo(
    () => ({
      ...(palette.statusBar === 'light' ? DarkTheme : DefaultTheme),
      colors: {
        ...(palette.statusBar === 'light' ? DarkTheme : DefaultTheme).colors,
        background: palette.bg,
        card: palette.paper,
        text: palette.ink,
        border: palette.line,
        primary: palette.emerald,
      },
    }),
    [palette]
  );

  return (
    <ThemeProvider value={navTheme}>
      <StatusBar style={palette.statusBar === 'light' ? 'light' : 'dark'} />
      <AuthGate>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: palette.bg },
            headerTintColor: palette.ink,
            headerShadowVisible: false,
            headerTitleStyle: { fontWeight: '700', fontSize: 17 },
            contentStyle: { backgroundColor: palette.bg },
          }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="lesson/[id]" options={{ headerShown: false }} />
          <Stack.Screen name="quiz/[id]" options={{ title: t('quiz.title') }} />
        </Stack>
      </AuthGate>
    </ThemeProvider>
  );
}
