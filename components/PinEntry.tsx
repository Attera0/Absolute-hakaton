import { useState } from 'react';
import { Animated, Pressable, Text, View, type Animated as AnimatedType } from 'react-native';

import { useT } from '@/src/providers/LocaleProvider';
import { useTheme } from '@/src/providers/ThemeProvider';

type ShakeValue = AnimatedType.Value;

/** Цифровая клавиатура ПИН-кода: 4 точки-индикатора + мягкая тряска при ошибке. */
export function PinEntry({ onComplete }: { onComplete: (pin: string) => boolean }) {
  const [digits, setDigits] = useState('');
  const [error, setError] = useState(false);
  const [shake] = useState<ShakeValue>(() => new Animated.Value(0));
  const { palette } = useTheme();
  const { t } = useT();

  function press(key: string) {
    setError(false);
    if (key === 'delete') {
      setDigits(digits.slice(0, -1));
      return;
    }
    const next = digits + key;
    if (next.length < 4) {
      setDigits(next);
      return;
    }
    setDigits('');
    if (!onComplete(next)) {
      setError(true);
      Animated.sequence(
        [-8, 8, -5, 5, 0].map((toValue) =>
          Animated.timing(shake, { toValue, duration: 70, useNativeDriver: true })
        )
      ).start();
    }
  }

  return (
    <View style={{ gap: 20, width: '100%', maxWidth: 320, alignSelf: 'center' }}>
      <Animated.View
        accessibilityLabel="PIN"
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          gap: 18,
          transform: [{ translateX: shake }],
        }}>
        {[0, 1, 2, 3].map((index) => (
          <View
            key={index}
            style={{
              width: 18,
              height: 18,
              borderRadius: 9,
              borderWidth: 2,
              borderColor: error ? palette.danger : palette.emerald,
              backgroundColor: index < digits.length ? palette.emerald : 'transparent',
            }}
          />
        ))}
      </Animated.View>
      {error ? (
        <Text accessibilityLiveRegion="polite" style={{ color: palette.danger, textAlign: 'center' }}>
          {t('settings.pinWrong')}
        </Text>
      ) : null}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'delete'].map((key) => (
          <Pressable
            key={key}
            accessibilityRole="button"
            accessibilityLabel={key === 'delete' ? t('keypad.delete') : key}
            onPress={() => press(key)}
            style={({ pressed }) => ({
              width: '28%',
              minHeight: 64,
              borderRadius: 24,
              backgroundColor: palette.surface,
              justifyContent: 'center',
              alignItems: 'center',
              opacity: pressed ? 0.6 : 1,
            })}>
            <Text style={{ color: palette.ink, fontSize: 26 }}>{key === 'delete' ? '⌫' : key}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
