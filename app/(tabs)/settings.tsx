import { Text, TextInput, View, StyleSheet, Pressable } from 'react-native';
import { useMemo, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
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
import { type Palette, radius, typeScale } from '@/constants/theme';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';
import { useT } from '@/src/providers/LocaleProvider';
import { PassportCard } from '@/components/PassportCard';

export default function SettingsScreen() {
  const { settings, update } = useSettings();
  const avatars = useAvatarList();
  const { palette, large } = useTheme();
  const { t } = useT();
  const router = useRouter();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);
  const text = useMemo(() => typeScale(large), [large]);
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

  // Раздел специальных возможностей вынесен в отдельный экран /accessibility.
  return (
    <Screen>
      <AppHeader title={t('settings.title')} subtitle={t('settings.subtitle')} />

      <PassportCard />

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
          {/* Последняя плитка — загрузка своего фото, широкая, с подписью. */}
          <Pressable
            accessibilityLabel={t('settings.uploadPhoto')}
            onPress={pickPhoto}
            style={({ pressed }) => [
              styles.uploadTile,
              { borderColor: settings.avatarUri ? palette.emerald : 'transparent' },
              pressed && { opacity: 0.72 },
            ]}>
            <View style={styles.uploadIcon}>
              <Ionicons name="camera-outline" size={20} color={palette.ink} />
            </View>
            <Text style={styles.uploadText}>{t('settings.uploadPhoto')}</Text>
          </Pressable>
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
            <Text style={[text.h3, { color: palette.ink }]}>{t('settings.lockSection')}</Text>
            <Text style={[text.caption, { color: palette.muted }]}>{t('settings.lockHint')}</Text>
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

      {/* Специальные возможности — отдельной строкой-карточкой, чтобы главные
          настройки не перегружались выборами темы и дальтонизма. Экран в стеке:
          системная «Назад» возвращается в настройки, а не на ленту. */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('settings.accessibilitySection')}
        accessibilityHint={t('settings.accessibilityHint')}
        onPress={() => router.push('/accessibility')}
        style={({ pressed }) => [pressed && { opacity: 0.74 }]}>
        <Card>
          <View style={styles.accRow}>
            <View style={styles.accIcon}>
              <Ionicons name="accessibility-outline" size={large ? 24 : 20} color={palette.ink} />
            </View>
            <View style={styles.accText}>
              <Text style={[text.h3, { color: palette.ink }]}>
                {t('settings.accessibilitySection')}
              </Text>
              <Text style={[text.caption, { color: palette.muted }]} numberOfLines={2}>
                {t('settings.accessibilitySummary', {
                  theme: t(`settings.theme.${settings.theme}`),
                  mode: settings.visuallyImpaired
                    ? t('settings.viOn')
                    : t(`settings.colorMode.${settings.colorMode}`),
                })}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={large ? 22 : 18} color={palette.subtle} />
          </View>
        </Card>
      </Pressable>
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
    uploadTile: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      alignSelf: 'flex-start',
      minHeight: 56,
      borderRadius: radius.md,
      borderWidth: 2.5,
      backgroundColor: palette.surface,
      paddingHorizontal: 14,
      paddingRight: 18,
      shadowOpacity: 0.18,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 3 },
      elevation: 2,
    },
    uploadIcon: {
      width: 34,
      height: 34,
      borderRadius: 17,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: palette.paper,
    },
    uploadText: {
      fontSize: 14,
      fontWeight: '700',
      color: palette.ink,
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
    accRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    accIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: palette.emeraldSoft,
    },
    accText: {
      flex: 1,
      gap: 3,
    },
  });
