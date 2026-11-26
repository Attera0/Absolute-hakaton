import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated } from 'react-native';

/**
 * Плавная смена слайда сторис: содержимое входит лёгким сдвигом и
 * проявляется. `direction` = 1 — вперёд («Дальше»), -1 — назад.
 *
 * Анимация идёт на нативном драйвере и не блокирует интерфейс: можно
 * листать быстрее, чем длятся 280 мс. На первом показе анимация не играет —
 * слайд открывается сразу, чтобы не мигать «из пустоты».
 */
export function useSlideTransition(direction: 1 | -1, initialIndex = 0) {
  const [progress] = useState(() => new Animated.Value(1));
  const [shown, setShown] = useState(initialIndex);
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      // Первый показ: карточка уже на месте, анимация не нужна.
      mounted.current = true;
      return;
    }
    progress.setValue(0);
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 280,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [shown, progress]);

  const go = (next: number, total: number) => {
    const clamped = Math.max(0, Math.min(total - 1, next));
    setShown(clamped);
  };

  const animatedStyle = useMemo(
    () => ({
      opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [0.2, 1] }),
      transform: [
        {
          translateX: progress.interpolate({
            inputRange: [0, 1],
            outputRange: [direction * 28, 0],
          }),
        },
        {
          translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }),
        },
      ],
    }),
    [progress, direction]
  );

  return { shown, go, animatedStyle };
}

/** Ленивая инициализация состояния без «эффекта при монтировании». */
export function useRefOnce<T>(init: () => T): T {
  const [value] = useState(init);
  return value;
}
