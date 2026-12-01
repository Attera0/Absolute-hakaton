import { Pressable, Switch, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo } from 'react';
import { Stack, useRouter } from 'expo-router';

import {
  AppHeader,
  Card,
  Pill,
  Screen,
  SectionTitle,
} from '@/components/ui';
import { type Palette, radius, typeScale } from '@/constants/theme';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';
import { useSettings } from '@/src/providers/SettingsProvider';
import { useT } from '@/src/providers/LocaleProvider';
import { useAppStore } from '@/src/store/useAppStore';
import type { ColorMode, ThemeId } from '@/src/types';

const themes: ThemeId[] = ['light', 'dark', 'cyber', 'matcha', 'terminal'];
const modes: ColorMode[] = ['default', 'protanopia', 'deuteranopia', 'tritanopia'];

/**
 * Специальные возможности — отдельный экран в стеке (не вкладка): системная
 * кнопка «Назад» работает сама и не выбрасывает на ленту.
 */
export default function AccessibilityScreen() {
  const { settings, update } = useSettings();
  const { palette, large } = useTheme();
  const { t } = useT();
  const router = useRouter();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);
  const text = useMemo(() => typeScale(large), [large]);

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/settings');
  };

  return (
    <Screen>
      <Stack.Screen options={{ title: t('settings.accessibilitySection') }} />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('common.back')}
        onPress={goBack}
        style={({ pressed }) => [styles.cardHeader, pressed && { opacity: 0.72 }]}>
        <Ionicons name="chevron-back" size={large ? 24 : 20} color={palette.ink} />
        <Text style={[styles.cardHeaderText, { color: palette.ink }]}>{t('common.back')}</Text>
      </Pressable>
      <AppHeader
        title={t('settings.accessibilitySection')}
        subtitle={t('settings.accessibilityHint')}
      />

      <Card>
        <SectionTitle title={t('settings.themeSection')} />
        <View style={styles.themeGrid}>
          {themes.map((theme) => (
            <Text
              key={theme}
              accessibilityRole="button"
              accessibilityState={{ selected: settings.theme === theme }}
              style={[styles.themeItem, settings.theme === theme && styles.themeItemActive]}
              onPress={() => update({ theme })}>
              {t(`settings.theme.${theme}`)}
            </Text>
          ))}
        </View>
      </Card>

      <Card>
        <SectionTitle title={t('settings.colorModeSection')} />
        <View style={styles.themeGrid}>
          {modes.map((colorMode) => (
            <Text
              key={colorMode}
              accessibilityRole="button"
              accessibilityState={{ selected: settings.colorMode === colorMode }}
              style={[styles.themeItem, settings.colorMode === colorMode && styles.themeItemActive]}
              onPress={() => update({ colorMode })}>
              {t(`settings.colorMode.${colorMode}`)}
            </Text>
          ))}
        </View>
      </Card>

      <Card accent={settings.visuallyImpaired ? 'emerald' : 'none'}>
        <View style={styles.viHead}>
          <View style={styles.viText}>
            <Text style={[text.h3, { color: palette.ink }]}>{t('settings.viSection')}</Text>
            <Text style={[text.caption, { color: palette.muted }]}>{t('settings.viHint')}</Text>
          </View>
          <Switch
            accessibilityLabel={t('settings.viSection')}
            value={settings.visuallyImpaired}
            onValueChange={(value) => {
              update({ visuallyImpaired: value });
              useAppStore.getState().setVisuallyImpaired(value);
            }}
            trackColor={{ false: palette.line, true: palette.emerald }}
            thumbColor={palette.paper}
            ios_backgroundColor={palette.line}
          />
        </View>
        <Pill
          label={t(settings.visuallyImpaired ? 'settings.viOn' : 'settings.viOff')}
          tone={settings.visuallyImpaired ? 'emerald' : 'muted'}
        />
      </Card>
    </Screen>
  );
}

const makeStyles = (palette: Palette) =>
  ({
    themeGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    themeItem: {
      fontSize: 13,
      fontWeight: '700',
      color: palette.ink,
      backgroundColor: palette.surface,
      borderWidth: 1,
      borderColor: palette.line,
      borderRadius: radius.pill,
      paddingHorizontal: 12,
      paddingVertical: 8,
      overflow: 'hidden',
    },
    themeItemActive: {
      backgroundColor: palette.emerald,
      borderColor: palette.emerald,
      color: palette.onAccent,
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      alignSelf: 'flex-start',
      paddingVertical: 4,
    },
    cardHeaderText: {
      fontSize: 15,
      fontWeight: '700',
    },
    viHead: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    viText: {
      flex: 1,
      gap: 4,
    },
  }) as const;
