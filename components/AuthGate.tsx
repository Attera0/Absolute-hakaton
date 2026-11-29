import { useState, type ReactNode } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { BrandMark, Screen, PrimaryButton, GhostButton } from '@/components/ui';
import { UserAvatar } from '@/components/UserAvatar';
import { Image } from 'react-native';
import { PinEntry } from '@/components/PinEntry';
import { pinHashOf, useSettings, verifyPin, nextPinSalt } from '@/src/providers/SettingsProvider';
import { useTheme } from '@/src/providers/ThemeProvider';
import { useT } from '@/src/providers/LocaleProvider';
import { useAppStore } from '@/src/store/useAppStore';
import { ageGroupFor, type AgeGroup } from '@/src/types';
import { maskBirthDigits, parseBirthDate } from '@/src/lib/birthDate';

/*
 * Этапы знакомства: имя → возраст → ПИН-код → подтверждение.
 * Профиль, созданный до проверки возраста, проходит только шаг возраста:
 * имя и ПИН-код у него уже есть.
 */
const STAGES = ['name', 'age', 'pin', 'confirm'] as const;
const AGE_ONLY = ['age'] as const;
const PIN_ONLY = ['lock'] as const;
type Stage = (typeof STAGES)[number] | (typeof PIN_ONLY)[number];

const TITLES: Record<Stage, string> = {
  name: 'auth.onboardNameTitle',
  age: 'auth.onboardAgeTitle',
  pin: 'auth.onboardPinTitle',
  confirm: 'auth.onboardConfirmTitle',
  lock: 'auth.lockGreeting',
};

export function AuthGate({ children }: { children: ReactNode }) {
  const { settings, hydrated, update, resetProfile } = useSettings();
  const { palette } = useTheme();
  const { t } = useT();
  const setAgeGroup = useAppStore((s) => s.setAgeGroup);
  const [unlocked, setUnlocked] = useState(false);
  const [stage, setStage] = useState<Stage>('name');
  const [name, setName] = useState('');
  const [birthInput, setBirthInput] = useState('');
  const [firstPin, setFirstPin] = useState('');
  const [reset, setReset] = useState(false);

  if (!hydrated) return <View style={{ flex: 1, backgroundColor: palette.bg }} />;
  if (settings.onboarded && (unlocked || !settings.pinHash)) return children;

  const onboarding = !settings.onboarded;
  // Без даты рождения (профиль из старой версии) спрашиваем только её, без ПИН.
  const askAge = !onboarding && settings.birthDate === null;
  const ordered: readonly Stage[] = onboarding ? STAGES : askAge ? AGE_ONLY : PIN_ONLY;
  const current = ordered.includes(stage) ? stage : ordered[0];
  const title = onboarding ? t(TITLES[current]) : t('auth.lockGreeting', { name: settings.name });

  const goNext = () => {
    if (!onboarding) return;
    const index = ordered.indexOf(current);
    const next = ordered[index + 1];
    if (next) setStage(next);
  };
  const goBack = () => {
    const index = ordered.indexOf(current);
    const previous = ordered[index - 1];
    if (previous) setStage(previous);
  };

  // Дата рождения валидна, если календарно корректна и возраст 1–80 лет.
  const birth = parseBirthDate(birthInput);
  const age = birth.ok ? birth.age : null;
  const group: AgeGroup | null = age !== null ? ageGroupFor(age) : null;

  const applyBirthDate = (iso: string, value: number) => {
    const nextGroup = ageGroupFor(value);
    // Смена группы просто переключает сценарий и стартовую цель; сама по
    // себе она не сбрасывает профиль — прогресс уроков остаётся.
    if (nextGroup !== settings.ageGroup) setAgeGroup(nextGroup);
    update({ birthDate: iso });
    if (onboarding) goNext();
  };

  const showAge = current === 'age';
  const showLock = current === 'lock';

  return (
    <Screen contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', gap: 20, paddingBottom: 36 }}>
      {showLock ? (
        <>
          {/* Бейдж приложения над аватаркой: контрастный и в светлой, и в тёмной теме. */}
          <View style={[styles.lockBadge, { backgroundColor: palette.emerald }]}>
            <Text style={[styles.lockBadgeText, { color: palette.onAccent }]}>
              {t('app.name')}
            </Text>
          </View>
          {/* Круглая аватарка 80×80 по центру: акцентная рамка + мягкая тень. */}
          <View
            style={[
              styles.lockAvatar,
              { borderColor: palette.emerald, backgroundColor: palette.surface, shadowColor: palette.shadow },
            ]}>
            <UserAvatar size={80} />
          </View>
          <Text style={[styles.lockTitle, { color: palette.ink }]}>{title}</Text>
        </>
      ) : (
        <>
          {current === 'name' ? (
            // На первом экране онбординга — иконка приложения с закруглёнными углами
            <View style={styles.brandRow}>
              <Image
                source={require('@/assets/images/icon.png')}
                style={styles.onboardIcon}
              />
              <Text style={[styles.brandKicker, { color: palette.emeraldDark }]}>
                {t('app.name')}
              </Text>
            </View>
          ) : (
            <View style={styles.brandRow}>
              <BrandMark size={72} />
              <Text style={[styles.brandKicker, { color: palette.emeraldDark }]}>
                {t('app.name')}
              </Text>
            </View>
          )}
          <Text style={[styles.lockTitle, { color: palette.ink }]}>{title}</Text>
        </>
      )}
      {(onboarding || showAge) && (
        <Text style={{ color: palette.muted, textAlign: 'center' }}>
          {t('auth.step', { step: ordered.indexOf(current) + 1, total: ordered.length })}
        </Text>
      )}

      {showAge ? (
        <>
          <Text style={{ color: palette.muted, textAlign: 'center' }}>{t('auth.onboardAgeHint')}</Text>
          <View
            style={[
              styles.birthField,
              { borderColor: palette.line, backgroundColor: palette.surface },
            ]}>
            <TextInput
              accessibilityLabel={t('auth.onboardAgeLabel')}
              value={birthInput}
              onChangeText={(text) => setBirthInput(maskBirthDigits(text))}
              keyboardType="number-pad"
              maxLength={10}
              placeholder={t('auth.birthPlaceholder')}
              placeholderTextColor={palette.muted}
              style={[styles.birthInput, { color: palette.ink }]}
            />
            {birthInput.length > 0 ? (
              <Text
                accessibilityRole="button"
                accessibilityLabel={t('keypad.delete')}
                onPress={() => setBirthInput('')}
                style={{ color: palette.muted, paddingHorizontal: 16, fontSize: 20 }}>
                ⌫
              </Text>
            ) : null}
          </View>
          {birthInput.length > 0 && !birth.ok ? (
            <Text style={{ color: palette.danger, textAlign: 'center', fontWeight: '600' }}>
              {t('auth.birthInvalid')}
            </Text>
          ) : age !== null && group ? (
            <Text style={{ color: palette.emeraldDark, textAlign: 'center', fontWeight: '700' }}>
              {t('auth.onboardAgeGroupInfo', {
                age,
                mode: t(group === 'kids' ? 'age.kidsMode' : 'age.teenMode'),
              })}
            </Text>
          ) : null}
          <PrimaryButton
            title={onboarding ? t('common.continue') : t('common.save')}
            disabled={!birth.ok}
            onPress={() => { if (birth.ok) applyBirthDate(birth.iso, birth.age); }}
          />
        </>
      ) : onboarding && current === 'name' ? (
        <>
          <TextInput value={name} onChangeText={setName} maxLength={40} placeholder={t('auth.namePlaceholder')} placeholderTextColor={palette.muted} style={{ backgroundColor: palette.surface, color: palette.ink, padding: 18, borderRadius: 18, fontSize: 20 }} />
          <PrimaryButton title={t('common.continue')} disabled={!name.trim()} onPress={() => { update({ name: name.trim() }); goNext(); }} />
        </>
      ) : (
        <PinEntry key={`${onboarding}-${current}`} onComplete={(pin) => {
          if (!onboarding) { const valid = verifyPin(pin, settings.pinHash); setUnlocked(valid); return valid; }
          if (current === 'pin') { setFirstPin(pin); goNext(); return true; }
          if (pin !== firstPin) return false;
          update({ pinHash: pinHashOf(pin, nextPinSalt()), onboarded: true });
          setUnlocked(true);
          return true;
        }} />
      )}

      {onboarding && ordered.indexOf(current) > 0 && <GhostButton title={t('common.back')} onPress={goBack} />}
      {showLock && <GhostButton title={t('auth.forgot')} onPress={() => setReset(true)} />}
      {reset && <>
        <Text style={[styles.forgotText, { color: palette.ink }]}>{t('auth.forgotConfirm')}</Text>
        <PrimaryButton title={t('settings.resetVault')} tone="danger" onPress={() => {
          useAppStore.setState(useAppStore.getInitialState());
          setUnlocked(false); setStage('name'); setName(''); setBirthInput(''); setReset(false);
          void resetProfile();
        }} />
        <GhostButton title={t('common.cancel')} onPress={() => setReset(false)} />
      </>}
    </Screen>
  );
}

const styles = StyleSheet.create({
  brandRow: {
    alignItems: 'center',
    gap: 14,
  },
  brandKicker: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.8,
    textTransform: 'uppercase',
  },
  onboardIcon: {
    width: 80,
    height: 80,
    borderRadius: 22,
  },
  lockBadge: {
    alignSelf: 'center',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
  },
  lockBadgeText: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.8,
    textTransform: 'uppercase',
  },
  lockAvatar: {
    alignSelf: 'center',
    width: 94,
    height: 94,
    borderRadius: 47,
    borderWidth: 3,
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  lockTitle: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  birthField: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
    width: '100%',
    maxWidth: 320,
    alignSelf: 'center',
  },
  birthInput: {
    flex: 1,
    fontSize: 24,
    fontWeight: '800',
    padding: 18,
  },
  forgotText: {
    textAlign: 'center',
  },
});
