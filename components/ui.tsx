import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useMemo, useState, type ComponentProps, type ReactNode } from 'react';
import {
  Animated,
  Easing,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  type ScrollViewProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Svg, { Circle, Defs, Ellipse, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { UserAvatarArt } from '@/components/UserAvatarArt';
import type { AvatarId } from '@/src/types';
import { radius, shadowFor, typeScale, type Palette } from '@/constants/theme';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';
import { useSettings } from '@/src/providers/SettingsProvider';
import { useT } from '@/src/providers/LocaleProvider';

export type AppIconName = ComponentProps<typeof Ionicons>['name'];
export type MascotMood = 'happy' | 'think' | 'wow';

type CardAccent = 'emerald' | 'indigo' | 'gold' | 'danger' | 'none';
type PillTone = 'emerald' | 'indigo' | 'gold' | 'danger' | 'muted';

function pillColors(p: Palette): Record<PillTone, { background: string; text: string }> {
  return {
    emerald: { background: p.emeraldSoft, text: p.emeraldDark },
    indigo: { background: p.indigoSoft, text: p.indigo },
    gold: { background: p.goldSoft, text: p.amberInk },
    danger: { background: p.dangerSoft, text: p.danger },
    muted: { background: p.surface, text: p.muted },
  };
}

/** Прозрачный hero-контейнер (для Card.hero) — padding 22, radius xl. */
export function Card({
  children,
  style,
  accent = 'none',
  padded = true,
  hero = false,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  accent?: CardAccent;
  padded?: boolean;
  hero?: boolean;
}) {
  const { palette } = useTheme();
  const { settings } = useSettings();
  const large = settings.visuallyImpaired;
  const s = scaleStyles(styles, large);
  const borderColor =
    accent === 'emerald'
      ? palette.emerald
      : accent === 'indigo'
        ? palette.indigo
        : accent === 'gold'
          ? palette.gold
          : accent === 'danger'
            ? palette.danger
            : large
              ? palette.border
              : palette.line;

  return (
    <View
      style={[
        hero ? s.cardHero : s.card,
        { backgroundColor: palette.paper, borderColor },
        padded && (hero ? s.cardHeroPad : s.cardPadded),
        hero ? {} : shadowFor(palette),
        style,
      ]}>
      {children}
    </View>
  );
}
export function Pill({
  label,
  tone = 'emerald',
  icon,
  onDark = false,
}: {
  label: string;
  tone?: PillTone;
  icon?: AppIconName;
  onDark?: boolean;
}) {
  const { palette, large } = useTheme();
  const st = useMemo(() => scaleStyles(styles, large), [large]);
  const colors = pillColors(palette)[tone];
  const textColor = onDark ? palette.heroInk : colors.text;
  const background = onDark ? 'rgba(255,255,255,0.12)' : colors.background;
  return (
    <View style={[st.pill, { backgroundColor: background }]}>
      {icon ? <Ionicons name={icon} size={large ? 15 : 12} color={textColor} /> : null}
      <Text style={[st.pillText, { color: textColor }]}>{label}</Text>
    </View>
  );
}

export function ProgressBar({
  value,
  height = 10,
  tone = 'emerald',
  onDark = false,
}: {
  value: number;
  height?: number;
  tone?: 'emerald' | 'indigo';
  onDark?: boolean;
}) {
  const { palette } = useTheme();
  const pct = Math.max(0, Math.min(100, Math.round(value * 100)));
  const color = tone === 'indigo' ? palette.indigo : palette.emerald;
  const trackBg = onDark ? 'rgba(255,255,255,0.12)' : palette.surface;
  return (
    <View style={[styles.track, { height, borderRadius: height / 2, backgroundColor: trackBg }]}>
      <View
        style={[
          styles.fill,
          {
            width: `${pct}%`,
            height,
            borderRadius: height / 2,
            backgroundColor: color,
            borderTopWidth: Math.min(height / 4, 4),
            borderTopColor: 'rgba(255,255,255,0.22)',
          },
        ]}
      />
    </View>
  );
}

export function PrimaryButton({
  title,
  onPress,
  disabled,
  tone = 'emerald',
  icon,
  style,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  tone?: 'emerald' | 'indigo' | 'danger';
  icon?: AppIconName;
  style?: StyleProp<ViewStyle>;
}) {
  const { palette, large } = useTheme();
  const st = useMemo(() => scaleStyles(styles, large), [large]);
  const backgroundColor =
    tone === 'indigo' ? palette.indigo : tone === 'danger' ? palette.danger : palette.emerald;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        st.button,
        { backgroundColor, opacity: disabled ? 0.42 : pressed ? 0.84 : 1 },
        style,
      ]}>
      {icon ? <Ionicons name={icon} size={large ? 22 : 18} color={palette.onAccent} /> : null}
      <Text style={[st.buttonText, { color: palette.onAccent }]}>{title}</Text>
    </Pressable>
  );
}

export function GhostButton({
  title,
  onPress,
  tone = 'indigo',
  icon,
}: {
  title: string;
  onPress: () => void;
  tone?: 'indigo' | 'emerald' | 'danger';
  icon?: AppIconName;
}) {
  const { palette, large } = useTheme();
  const st = useMemo(() => scaleStyles(styles, large), [large]);
  const color =
    tone === 'danger' ? palette.danger : tone === 'emerald' ? palette.emeraldDark : palette.indigo;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [st.ghost, pressed && { opacity: 0.62 }]}>
      {icon ? <Ionicons name={icon} size={large ? 20 : 16} color={color} /> : null}
      <Text style={[st.ghostText, { color }]}>{title}</Text>
    </Pressable>
  );
}

/**
 * Аватарка «Казначея»: объёмный 2.5D-монстрик-дворецкий на графитовом диске.
 * Рисуется через react-native-svg, масштабируется от size (28…72).
 * Базовые золотые тона фиксированы (фирменный бренд-цвет), фон/детали — на палитре.
 */
export function Mascot({ size = 56, mood = 'happy' }: { size?: number; mood?: MascotMood }) {
  const { t } = useT();
  const { palette } = useTheme();
  // mood влияет на глаза и рот; happy — ухмылка с клычком (по умолчанию).
  const eyesClosed = mood === 'think';
  const mouthOpen = mood === 'wow';
  const mouthSmirk = mood === 'happy';

  return (
    <View
      style={[
        styles.mascot,
        {
          width: size,
          height: size,
          shadowColor: palette.shadow,
        },
      ]}>
      <Svg width={size} height={size} viewBox="0 0 100 100" accessibilityLabel={t('mascot.name')}>
        <Defs>
          <RadialGradient id="treasurer-bg" cx="0.38" cy="0.3" r="0.95">
            <Stop offset="0" stopColor="#33333A" />
            <Stop offset="0.62" stopColor="#1E1E24" />
            <Stop offset="1" stopColor="#101014" />
          </RadialGradient>
          <RadialGradient id="treasurer-body" cx="0.4" cy="0.24" r="0.95">
            <Stop offset="0" stopColor="#FFF078" />
            <Stop offset="0.55" stopColor="#FFDD2D" />
            <Stop offset="1" stopColor="#F59E0B" />
          </RadialGradient>
        </Defs>

        {/* Фон-диск с золотой рамкой */}
        <Circle cx={50} cy={50} r={48} fill="#FFDD2D" />
        <Circle cx={50} cy={50} r={46} fill="url(#treasurer-bg)" />

        {/* Ушки-антеннки: стебли + круглые кончики */}
        <Path
          d="M 38 31 C 34 24, 28 22, 22 23"
          stroke="#FFC61A"
          strokeWidth={3.4}
          strokeLinecap="round"
          fill="none"
        />
        <Path
          d="M 62 31 C 66 24, 72 22, 78 23"
          stroke="#FFC61A"
          strokeWidth={3.4}
          strokeLinecap="round"
          fill="none"
        />
        <Circle cx={20} cy={22} r={5.2} fill="url(#treasurer-body)" />
        <Circle cx={80} cy={22} r={5.2} fill="url(#treasurer-body)" />

        {/* Тело: овал с объёмным градиентом */}
        <Ellipse cx={50} cy={57} rx={34} ry={32} fill="url(#treasurer-body)" />
        {/* Мягкая тень снизу тела */}
        <Ellipse cx={50} cy={84.5} rx={21} ry={6.5} fill="#B45309" opacity={0.42} />

        {/* Верхний блик */}
        <Ellipse cx={38.5} cy={40} rx={8} ry={5.4} fill="#FFFFFF" opacity={0.5} transform="rotate(-24 38.5 40)" />

        {/* Глаза: белки, зрачки, блики; think — прищур */}
        {eyesClosed ? (
          <>
            <Path d="M 34 56 C 37 53.4, 41 53.4, 44 56" stroke="#141418" strokeWidth={2.6} strokeLinecap="round" fill="none" />
            <Path d="M 56 56 C 59 53.4, 63 53.4, 66 56" stroke="#141418" strokeWidth={2.6} strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            <Ellipse cx={39} cy={55.4} rx={7} ry={7.8} fill="#FFFFFF" />
            <Ellipse cx={61} cy={55.4} rx={7} ry={7.8} fill="#FFFFFF" />
            <Circle cx={mood === 'wow' ? 39.8 : 40.4} cy={mood === 'wow' ? 56.4 : 56.8} r={3.7} fill="#141418" />
            <Circle cx={mood === 'wow' ? 60.2 : 59.6} cy={mood === 'wow' ? 56.4 : 56.8} r={3.7} fill="#141418" />
            <Circle cx={41.8} cy={53.2} r={1.5} fill="#FFFFFF" />
            <Circle cx={62.2} cy={53.2} r={1.5} fill="#FFFFFF" />
          </>
        )}

        {/* Рот: ухмылка с клычком / открытый «вау» / сдержанная линия */}
        {mouthOpen ? (
          <>
            <Ellipse cx={50} cy={68} rx={9.5} ry={7} fill="#5B2A0F" />
            <Path d="M 42 66.4 C 45 63.6, 55 63.6, 58 66.4" stroke="#FFFFFF" strokeWidth={2.6} strokeLinecap="round" fill="none" />
          </>
        ) : mouthSmirk ? (
          <>
            <Path
              d="M 37.5 66.5 C 42.5 71.5, 55.5 71.5, 62.5 65"
              stroke="#5B2A0F"
              strokeWidth={2.6}
              strokeLinecap="round"
              fill="none"
            />
            {/* Клычок под правым краем улыбки */}
            <Path d="M 57 68.6 C 58.8 68.6, 59.8 70.2, 59.6 72.4 C 58.2 71.6, 56.6 70.4, 56.2 68.8 Z" fill="#FFFFFF" />
          </>
        ) : (
          <Path d="M 43 68.5 C 47 70.3, 53 70.3, 57 68.5" stroke="#5B2A0F" strokeWidth={2.4} strokeLinecap="round" fill="none" />
        )}

        {/* Бабочка-галстук дворецкого */}
        <Path d="M 38 79.5 L 48.4 84 L 38 88.5 C 36.4 86.5, 36.4 81.5, 38 79.5 Z" fill="#17171B" />
        <Path d="M 62 79.5 L 51.6 84 L 62 88.5 C 63.6 86.5, 63.6 81.5, 62 79.5 Z" fill="#17171B" />
        <Rect x={47.2} y={80.6} width={5.6} height={6.8} rx={2.2} fill="#17171B" />
      </Svg>
    </View>
  );
}

/** Новая шапка: { title, subtitle?, accessory? }, kicker всегда t('app.name'), без маскота/колонки. */
export function AppHeader({
  title,
  subtitle,
  accessory,
}: {
  title: string;
  subtitle?: string;
  accessory?: ReactNode;
}) {
  const { palette, large } = useTheme();
  const { t } = useT();
  const { settings } = useSettings();
  const router = useRouter();
  const st = useMemo(() => scaleStyles(styles, large), [large]);
  const text = useMemo(() => typeScale(large), [large]);
  return (
    <View style={st.header}>
      <View style={styles.headerText}>
        <Text style={[text.kicker, { color: palette.emeraldDark }]}>{t('app.name')}</Text>
        <Text style={[text.h1, { color: palette.ink }]}>{title}</Text>
        {subtitle ? <Text style={[text.bodySm, { color: palette.muted }]}>{subtitle}</Text> : null}
      </View>
      {accessory ?? (
        <HeaderAvatar
          avatarId={settings.avatarId}
          avatarUri={settings.avatarUri}
          onPress={() => router.push('/(tabs)/settings')}
        />
    )}
    </View>
  );
}

/** Круглый аватар пользователя в шапке: рамка, тень и переход в «Настройки». */
function HeaderAvatar({
  avatarId,
  avatarUri,
  onPress,
}: {
  avatarId: AvatarId;
  avatarUri: string | null;
  onPress: () => void;
}) {
  const { palette } = useTheme();
  const { t } = useT();
  const frame = { borderRadius: 19, borderWidth: 1.5 };
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t('tabs.settings')}
      onPress={onPress}
      style={({ pressed }) => [
        styles.headerAvatar,
        { borderColor: palette.line, shadowColor: palette.shadow },
        pressed && { opacity: 0.75 },
      ]}>
      {avatarUri ? (
        <Image
          source={{ uri: avatarUri }}
          style={{ width: 38, height: 38, ...frame }}
        />
      ) : (
        <UserAvatarArt id={avatarId} size={38} />
      )}
    </Pressable>
  );
}

export function Screen({
  children,
  contentContainerStyle,
  safeTop = true,
  style,
  ...rest
}: ScrollViewProps & { safeTop?: boolean }) {
  const insets = useSafeAreaInsets();
  const { palette } = useTheme();
  // insets.top бывает нулевым до первого замера SafeAreaProvider (и в
  // экспо-вебе). StatusBar.currentHeight на Android известен всегда, поэтому
  // страхует верхний отступ, чтобы контент не залезал под статус-бар.
  const statusHeight = Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0;
  const topPad = safeTop ? Math.max(insets.top, statusHeight) + 12 : 12;
  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: palette.bg }, style]}
      contentContainerStyle={[
        styles.screenContent,
        { paddingTop: topPad },
        contentContainerStyle,
      ]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      {...rest}>
      {children}
    </ScrollView>
  );
}

export function SectionTitle({ title, hint }: { title: string; hint?: string }) {
  const { palette, large } = useTheme();
  const text = useMemo(() => typeScale(large), [large]);
  return (
    <View style={styles.sectionRow}>
      <Text style={[text.h3, { color: palette.ink }]}>{title}</Text>
      {hint ? <Text style={[text.caption, { color: palette.muted }]}>{hint}</Text> : null}
    </View>
  );
}

export function StatTile({
  label,
  value,
  tone = 'ink',
  size = 'md',
  onDark = false,
}: {
  label: string;
  value: string;
  tone?: 'ink' | 'emerald' | 'indigo' | 'danger';
  size?: 'md' | 'lg';
  onDark?: boolean;
}) {
  const { palette, large } = useTheme();
  const text = useMemo(() => typeScale(large), [large]);
  const color =
    tone === 'emerald'
      ? palette.emeraldDark
      : tone === 'indigo'
        ? palette.indigo
        : tone === 'danger'
          ? palette.danger
          : palette.ink;
  // На тёмном hero жёлтая цифра — фирменный акцент Т-Банка (11.9:1 на графите).
  const textColor = onDark ? (tone === 'emerald' ? palette.emerald : palette.heroInk) : color;
  const labelColor = onDark ? palette.heroInkSoft : palette.muted;
  const baseValueSize = size === 'lg' ? 30 : 16;
  const valueSize = large ? Math.round(baseValueSize * 1.25) : baseValueSize;
  return (
    <View style={styles.stat}>
      <Text style={[text.caption, { color: labelColor }]}>{label}</Text>
      <Text style={{ ...text.h1, fontSize: valueSize, lineHeight: valueSize + 4, color: textColor }}>
        {value}
      </Text>
    </View>
  );
}

export function Chip({
  label,
  onPress,
  active = false,
  icon,
  tone = 'emerald',
}: {
  label: string;
  onPress: () => void;
  active?: boolean;
  icon?: AppIconName;
  tone?: 'emerald' | 'indigo';
}) {
  const { palette, large } = useTheme();
  const st = useMemo(() => scaleStyles(styles, large), [large]);
  const color = tone === 'indigo' ? palette.indigo : palette.emeraldDark;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        st.chip,
        {
          borderColor: active ? color : palette.line,
          backgroundColor: active ? color : palette.paper,
        },
        pressed && { opacity: 0.72 },
      ]}>
      {icon ? <Ionicons name={icon} size={large ? 19 : 15} color={active ? palette.onAccent : color} /> : null}
      <Text style={[st.chipText, { color: active ? palette.onAccent : palette.ink }]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function IconBadge({
  name,
  tone = 'emerald',
  size = 40,
}: {
  name: AppIconName;
  tone?: 'emerald' | 'indigo' | 'gold' | 'danger';
  size?: number;
}) {
  const { palette, large } = useTheme();
  const side = large ? Math.round(size * 1.2) : size;
  const background =
    tone === 'indigo'
      ? palette.indigoSoft
      : tone === 'gold'
        ? palette.goldSoft
        : tone === 'danger'
          ? palette.dangerSoft
          : palette.emeraldSoft;
  const color =
    tone === 'indigo'
      ? palette.indigo
      : tone === 'gold'
        ? palette.amberInk
        : tone === 'danger'
          ? palette.danger
          : palette.emeraldDark;
  return (
    <View
      style={[
        styles.iconBadge,
        { width: side, height: side, borderRadius: side / 2, backgroundColor: background },
      ]}>
      <Ionicons name={name} size={side * 0.48} color={color} />
    </View>
  );
}

export function Divider() {
  const { palette } = useTheme();
  return <View style={[styles.divider, { backgroundColor: palette.line }]} />;
}

/** Сегментированный контроль: контейнер surface, активный сегмент paper. */
export function SegmentedControl({
  segments,
  selected,
  onChange,
}: {
  segments: { label: string; value: string }[];
  selected: string;
  onChange: (value: string) => void;
}) {
  const { palette, large } = useTheme();
  const st = useMemo(() => scaleStyles(styles, large), [large]);
  const text = useMemo(() => typeScale(large), [large]);
  return (
    <View style={[st.segmented, { backgroundColor: palette.surface }]}>
      {segments.map((s) => (
        <Pressable
          key={s.value}
          onPress={() => onChange(s.value)}
          style={({ pressed }) => [
            st.segment,
            selected === s.value && { backgroundColor: palette.paper },
            pressed && { opacity: 0.72 },
          ]}>
          <Text
            style={[
              text.bodySm,
              {
                color:
                  selected === s.value ? palette.ink : palette.muted,
                fontWeight: selected === s.value ? '700' : '500',
              },
            ]}>
            {s.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

/** Аватар-плитка 56×56: активная — обводка 2.5 emerald на подложке surface. */
export function AvatarTile({
  label,
  art,
  size = 56,
  active = false,
  onPress,
}: {
  label: string;
  /** Векторный рисунок аватарки; если не задан — показывается текст label. */
  art?: ReactNode;
  size?: number;
  active?: boolean;
  onPress?: () => void;
}) {
  const { palette, large } = useTheme();
  const side = large ? Math.round(size * 1.2) : size;
  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.avatarTile,
        {
          width: side,
          height: side,
          borderRadius: radius.md,
          borderWidth: active ? 2.5 : 0,
          borderColor: palette.emerald,
          backgroundColor: palette.surface,
          // Свечение — в цвет активной обводки текущей палитры (в т.ч. режимов дальтоников).
          shadowColor: palette.emerald,
          opacity: pressed ? 0.72 : 1,
        },
      ]}>
      {art ?? <Text style={{ fontSize: side * 0.5 }}>{label}</Text>}
    </Pressable>
  );
}

/** Анимированные точки «печатает…». */
export function TypingDots() {
  const { palette } = useTheme();
  const [anims] = useState(() => [0, 1, 2].map(() => new Animated.Value(0)));
  useEffect(() => {
    // Точки пульсируют по очереди: stagger запускает циклы со сдвигом.
    const loops = anims.map((a) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(a, {
            toValue: 1,
            duration: 420,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(a, {
            toValue: 0,
            duration: 420,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
        ])
      )
    );
    const staggered = Animated.stagger(170, loops);
    staggered.start();
    return () => staggered.stop();
  }, [anims]);

  return (
    <View style={styles.typingDots}>
      {anims.map((a, i) => (
        <Animated.View
          key={i}
          style={[
            styles.typingDot,
            {
              backgroundColor: palette.muted,
              transform: [
                {
                  scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.62, 1.25] }),
                },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  screenContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 16,
  },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  cardHero: {
    borderRadius: radius.xl,
    gap: 12,
  },
  cardPadded: {
    padding: 18,
    gap: 12,
  },
  cardHeroPad: {
    padding: 22,
    gap: 12,
  },
  pill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  pillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  track: {
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    minWidth: 0,
  },
  button: {
    minHeight: 50,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: {
    fontWeight: '800',
    fontSize: 15,
    flexShrink: 1,
    textAlign: 'center',
  },
  ghost: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
  },
  ghostText: {
    fontWeight: '700',
    fontSize: 14,
  },
  mascot: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  headerAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.16,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 2,
  },
  stat: {
    flex: 1,
    gap: 3,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  iconBadge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: 1,
  },
  segmented: {
    flexDirection: 'row',
    borderRadius: radius.md,
    padding: 4,
    gap: 4,
  },
  segment: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  avatarTile: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  typingDots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 8,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 2,
  },
});
