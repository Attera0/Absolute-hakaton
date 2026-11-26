import { Text, TextInput, View, StyleSheet } from 'react-native';
import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { UserAvatarArt, useAvatarList } from '@/components/UserAvatarArt';
import { PinEntry } from '@/components/PinEntry';
import {
  pinHashOf,
  nextPinSalt,
  useSettings,
  verifyPin,
} from '@/src/providers/SettingsProvider';
import {
  AppHeader,
  AvatarTile,
  Card,
  Pill,
  Screen,
  SectionTitle,
  SegmentedControl,
} from '@/components/ui';
import { type Palette, radius, type } from '@/constants/theme';
import { useTheme } from '@/src/providers/ThemeProvider';
import { useT } from '@/src/providers/LocaleProvider';
import type { ColorMode, ThemeId } from '@/src/types';

const themes: ThemeId[] = ['light', 'dark', 'cyber', 'matcha', 'terminal'];
const modes: ColorMode[] = ['default', 'protanopia', 'deuteranopia', 'tritanopia'];

export default function SettingsScreen() {
  const { settings, update } = useSettings();
  const avatars = useAvatarList();
  const { palette } = useTheme();
  const { t } = useT();
  const styles = makeStyles(palette);
  const [security, setSecurity] = useState<'old' | 'new' | 'confirm' | 'disable' | null>(null);

  const [newPin, setNewPin] = useState('');
  const [photoError, setPhotoError] = useState(false);
  async function pickPhoto() {
    setPhotoError(false);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
        base64: true,
      });
      if (result.canceled) return;
      const photo = result.assets[0];
      if (!photo.base64 || photo.base64.length > 1500000) {
        setPhotoError(true);
        return;
      }
      update({ avatarUri: `data:image/jpeg;base64,${photo.base64}` });
    } catch {
      setPhotoError(true);
    }
  }

  return (
    <Screen>
      <AppHeader title={t('settings.title')} subtitle={t('settings.subtitle')} />

      <Card>
        <SectionTitle title={t('settings.profileSection')} />
        <View style={styles.field}>
          <Text style={styles.label}>{t('settings.name')}</Text>
          <TextInput
            accessibilityLabel={t('settings.name')}
            value={settings.name}
            maxLength={40}
            onChangeText={(name) => update({ name })}
            placeholder={t('settings.namePlaceholder')}
            placeholderTextColor={palette.muted}
            style={styles.input}
          />
        </View>
      </Card>

      <Card>
        <SectionTitle title={t('settings.avatarSection')} hint={t('settings.avatarHint')} />
        <View style={styles.avatarGrid}>
          {avatars.map(({ id, label }) => (
            <AvatarTile
              key={id}
              label={label}
              art={<UserAvatarArt id={id} size={46} />}
              active={!settings.avatarUri && settings.avatarId === id}
              onPress={() => update({ avatarId: id, avatarUri: null })}
            />
          ))}
          {/* Последняя плитка — загрузка своего фото. */}
          <AvatarTile
            label={t('settings.uploadPhoto')}
            art={<Text style={{ fontSize: 26 }}>📷</Text>}
            active={Boolean(settings.avatarUri)}
            onPress={pickPhoto}
          />
        </View>
        {settings.avatarUri ? (
          <Text style={styles.resetPhoto} onPress={() => update({ avatarUri: null })}>
            {t('settings.resetPhoto')}
          </Text>
        ) : null}
        {photoError ? <Text style={styles.photoError}>{t('common.photoTooLarge')}</Text> : null}
      </Card>

      <Card>
        <SectionTitle title={t('settings.languageSection')} hint={t('settings.languageHint')} />
        <SegmentedControl
          segments={[
            { label: t('language.ru'), value: 'ru' },
            { label: t('language.en'), value: 'en' },
          ]}
          selected={settings.locale}
          onChange={(value) => update({ locale: value as 'ru' | 'en' })}
        />
      </Card>

      <Card>
        <View style={styles.lockHead}>
          <View style={styles.lockHeadText}>
            <Text style={[type.h3, { color: palette.ink }]}>{t('settings.lockSection')}</Text>
            <Text style={[type.caption, { color: palette.muted }]}>{t('settings.lockHint')}</Text>
          </View>
          <Pill
            label={t(settings.pinHash ? 'settings.lockOn' : 'settings.lockOff')}
            tone={settings.pinHash ? 'emerald' : 'muted'}
            icon={settings.pinHash ? 'lock-closed' : 'lock-open-outline'}
          />
        </View>
        <View style={styles.lockActions}>
          <Text
            style={styles.lockAction}
            onPress={() => setSecurity(settings.pinHash ? 'old' : 'new')}>
            {t(settings.pinHash ? 'settings.changePin' : 'settings.enablePin')}
          </Text>
          {settings.pinHash ? (
            <Text style={[styles.lockAction, styles.lockActionDanger]} onPress={() => setSecurity('disable')}>
              {t('settings.disablePin')}
            </Text>
          ) : null}
        </View>
        {security ? (
          <View style={styles.pinFlow}>
            <Text style={styles.pinPrompt}>
              {t(
                security === 'new'
                  ? 'settings.pinDialogSet'
                  : security === 'confirm'
                    ? 'settings.pinDialogConfirm'
                    : security === 'disable'
                      ? 'settings.pinDialogOld'
                      : 'settings.pinDialogOld'
              )}
            </Text>
            <PinEntry
              key={security}
              onComplete={(pin) => {
                if (security === 'old' || security === 'disable') {
                  if (!verifyPin(pin, settings.pinHash)) return false;
                  if (security === 'disable') {
                    update({ pinHash: null });
                    setSecurity(null);
                  } else {
                    setSecurity('new');
                  }
                  return true;
                }
                if (security === 'new') {
                  setNewPin(pin);
                  setSecurity('confirm');
                  return true;
                }
                if (pin !== newPin) return false;
                update({ pinHash: pinHashOf(pin, nextPinSalt()) });
                setSecurity(null);
                setNewPin('');
                return true;
              }}
            />
            <Text style={styles.lockAction} onPress={() => { setSecurity(null); setNewPin(''); }}>
              {t('common.cancel')}
            </Text>
          </View>
        ) : null}
      </Card>

      {/* Блок доступности — самый нижний: темы отображения и режимы для дальтоников. */}
      <Card>
        <SectionTitle title={t('settings.accessibilitySection')} />
        <View style={styles.themeGrid}>
          {themes.map((theme) => (
            <Text
              key={theme}
              style={[styles.themeItem, settings.theme === theme && styles.themeItemActive]}
              onPress={() => update({ theme })}>
              {t(`settings.theme.${theme}`)}
            </Text>
          ))}
        </View>
        <Text style={styles.colorModeTitle}>{t('settings.colorModeSection')}</Text>
        <View style={styles.themeGrid}>
          {modes.map((colorMode) => (
            <Text
              key={colorMode}
              style={[styles.themeItem, settings.colorMode === colorMode && styles.themeItemActive]}
              onPress={() => update({ colorMode })}>
              {t(`settings.colorMode.${colorMode}`)}
            </Text>
          ))}
        </View>
      </Card>
    </Screen>
  );
}

// lockHead: заголовок+подзаголовок слева (flex:1), Pill справа — не пересекаются на 360px.
const makeStyles = (palette: Palette) =>
  StyleSheet.create({
    field: {
      gap: 6,
    },
    label: {
      fontSize: 12,
      fontWeight: '700',
      color: palette.muted,
    },
    input: {
      borderWidth: 1,
      borderColor: palette.line,
      borderRadius: radius.sm,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontSize: 16,
      fontWeight: '600',
      color: palette.ink,
      backgroundColor: palette.surface,
    },
    avatarGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
    },
    resetPhoto: {
      fontSize: 13,
      fontWeight: '700',
      color: palette.danger,
    },
    photoError: {
      fontSize: 12,
      color: palette.danger,
    },
    lockHead: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    lockHeadText: {
      flex: 1,
      flexDirection: 'column',
      gap: 4,
    },
    lockActions: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 16,
    },
    lockAction: {
      fontSize: 14,
      fontWeight: '700',
      color: palette.emeraldDark,
      paddingVertical: 4,
    },
    lockActionDanger: {
      color: palette.danger,
    },
    pinFlow: {
      gap: 8,
      alignItems: 'center',
    },
    pinPrompt: {
      fontSize: 14,
      fontWeight: '700',
      color: palette.ink,
      textAlign: 'center',
    },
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
    colorModeTitle: {
      fontSize: 12,
      fontWeight: '700',
      color: palette.muted,
      marginTop: 8,
    },
  });
