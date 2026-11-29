import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { MIN_AGE } from '@/src/types';
import { useTheme } from '@/src/providers/ThemeProvider';
import { useT } from '@/src/providers/LocaleProvider';

/**
 * Свободный ввод возраста цифрами: от 1 года, без верхней границы.
 * Режим подбирается автоматически: до 14 — детский, 14 и старше — взрослый.
 */
export function AgePicker({ value, onChange }: { value: number | null; onChange: (age: number | null) => void }) {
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
            // Только цифры, без ведущих нулей; до 3 знаков — до 999 лет.
            const digits = text.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
            onChange(digits === '' ? null : Number(digits));
          }}
          keyboardType="number-pad"
          maxLength={3}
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
        {t('age.range', { min: MIN_AGE, max: '120' })}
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
