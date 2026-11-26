import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { MAX_AGE, MIN_AGE } from '@/src/types';
import { useTheme } from '@/src/providers/ThemeProvider';
import { useT } from '@/src/providers/LocaleProvider';

/**
 * Свободный ввод возраста цифрами: 1–17. Верхняя граница — строго до 18:
 * взрослым вход закрыт, приложение покажет вежливый отказ.
 */
export function AgePicker({
  value,
  onChange,
}: {
  value: number | null;
  onChange: (age: number | null) => void;
}) {
  const { palette } = useTheme();
  const { t } = useT();

  return (
    <View style={styles.wrap}>
      <View
        style={[
          styles.field,
          { borderColor: palette.line, backgroundColor: palette.surface },
        ]}>
        <TextInput
          accessibilityLabel={t('auth.onboardAgeLabel')}
          value={value === null ? '' : String(value)}
          onChangeText={(text) => {
            const digits = text.replace(/\D/g, '').slice(0, 2);
            onChange(digits === '' ? null : Number(digits));
          }}
          keyboardType="number-pad"
          maxLength={2}
          placeholder={t('auth.onboardAgePlaceholder')}
          placeholderTextColor={palette.muted}
          style={[styles.input, { color: palette.ink }]}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('keypad.delete')}
          onPress={() => onChange(null)}
          hitSlop={10}
          style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}>
          <Text style={[styles.clear, { color: palette.muted }]}>⌫</Text>
        </Pressable>
      </View>
      <Text style={[styles.range, { color: palette.muted }]}>
        {t('age.range', { min: MIN_AGE, max: MAX_AGE })}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 10,
    width: '100%',
    maxWidth: 320,
    alignSelf: 'center',
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    fontSize: 24,
    fontWeight: '800',
    padding: 18,
  },
  clear: {
    fontSize: 22,
    paddingHorizontal: 16,
  },
  range: {
    fontSize: 12,
    lineHeight: 17,
    textAlign: 'center',
  },
});
