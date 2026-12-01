import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImageManipulator from 'expo-image-manipulator';
import * as ImagePicker from 'expo-image-picker';
import * as Network from 'expo-network';
import { useRef, useState, type ComponentRef, useMemo, useEffect } from 'react';
import {
  Animated,
  Easing,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GhostButton, Mascot, Pill, TypingDots } from '@/components/ui';
import { cardShadow, type Palette, radius } from '@/constants/theme';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';
import { useT } from '@/src/providers/LocaleProvider';
import { useSettings } from '@/src/providers/SettingsProvider';
import { getProfile } from '@/src/data/profiles';
import { insightsForProfile } from '@/src/engine/insights';
import { answerPhotoQuestion, answerQuestion } from '@/src/llm/assist';
import { isLlmConfigured } from '@/src/llm/client';
import {
  selectBudgetBlock,
  selectGoalBlock,
  useAppStore,
} from '@/src/store/useAppStore';
import { translate } from '@/src/i18n';

const DEMOS: { labelKey: string; icon: string }[] = [
  { labelKey: 'chat.demo.stocks', icon: 'trending-up' as const },
  { labelKey: 'chat.demo.credit', icon: 'card-outline' as const },
  { labelKey: 'chat.demo.accounts', icon: 'eye-outline' as const },
  { labelKey: 'chat.demo.pillow', icon: 'shield-checkmark-outline' as const },
];

type Attachment = {
  uri: string;
  base64: string;
  mimeType: string;
};

export default function ChatScreen() {
  const { palette, large } = useTheme();
  const { t, locale } = useT();
  const { settings } = useSettings();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  const profileId = useAppStore((s) => s.profileId);
  const chat = useAppStore((s) => s.chat);
  const pushChat = useAppStore((s) => s.pushChat);
  const pushChatAsk = useAppStore((s) => s.pushChatAsk);
  const clearChat = useAppStore((s) => s.clearChat);

  const networkState = Network.useNetworkState();
  const isConnected = networkState.isConnected !== false && networkState.isInternetReachable !== false;
  const isAiOnline = isLlmConfigured() && isConnected;

  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [attachment, setAttachment] = useState<Attachment | null>(null);
  const [recording, setRecording] = useState(false);
  const [speechAvailable, setSpeechAvailable] = useState(false);
  const speechModuleRef = useRef<{
    start?: (opts: { lang: string; interimResults: boolean; continuous: boolean }) => void;
    stop?: () => void;
    requestPermissionsAsync?: () => Promise<{ granted: boolean }>;
    addListener?: (event: string, cb: (e: { isFinal: boolean; results: { transcript: string }[] }) => void) => { remove: () => void };
  } | null>(null);
  const pulseAnim = useRef(new Animated.Value(0));
  // Pulse-индикатор записи: interpolate создаёт производное анимированное
  // значение, не читая текущее значение ref.
  // eslint-disable-next-line react-hooks/refs
  const pulseOpacity = pulseAnim.current.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 1],
  });
  const chatIdRef = useRef(0);
  const chatId = () => {
    chatIdRef.current += 1;
    return `${chatIdRef.current}`;
  };

  // Голосовой ввод: модуль expo-speech-recognition грузим через require в
  // try/catch. Проверять NativeModules.ExpoSpeechRecognition нельзя: в
  // dev-клиенте Expo ключ может отсутствовать до первого require, и кнопка
  // микрофона «тихо» пропадала даже на рабочем девайсе. Если модуль не
  // загрузился (Expo Go, веб) — показываем задизейбленный микрофон.
  useEffect(() => {
    (async () => {
      try {
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const mod = require('expo-speech-recognition') as {
          start?: (opts: { lang: string; interimResults: boolean; continuous: boolean }) => void;
          stop?: () => void;
          requestPermissionsAsync?: () => Promise<{ granted: boolean }>;
          addListener?: (event: string, cb: (e: { isFinal: boolean; results: { transcript: string }[] }) => void) => { remove: () => void };
        };
        if (typeof mod?.start === 'function') {
          speechModuleRef.current = mod;
          setSpeechAvailable(true);
        }
      } catch {
        // Expo Go / веб: нативной части нет — остаёмся в режиме «нет микрофона».
      }
    })();
  }, []);

  const speechLang = useMemo(() => (locale === 'ru' ? 'ru-RU' : 'en-US'), [locale]);

  const startRecording = async () => {
    if (busy || recording) return;
    const mod = speechModuleRef.current;
    if (!mod) return;
    try {
      const granted = await mod.requestPermissionsAsync?.();
      if (!granted?.granted) return;
      setRecording(true);
      const anim = pulseAnim.current;
      anim.setValue(0);
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1,
            duration: 1200,
            useNativeDriver: false,
            easing: Easing.out(Easing.ease),
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: 1200,
            useNativeDriver: false,
            easing: Easing.out(Easing.ease),
          }),
        ])
      ).start();
      mod.start?.({
        lang: speechLang,
        interimResults: true,
        continuous: false,
      });
    } catch {
      setRecording(false);
    }
  };

  const stopRecording = () => {
    const mod = speechModuleRef.current;
    try {
      mod?.stop?.();
    } catch {
      // Игнорируем — запись уже могла завершиться.
    }
    setRecording(false);
  };

  const onSpeechResult = (result: {
    isFinal: boolean;
    results: { transcript: string }[];
  }) => {
    const transcript = result.results[0]?.transcript ?? '';
    setDraft(transcript);
    if (result.isFinal) {
      setRecording(false);
    }
  };

  useEffect(() => {
    if (!speechAvailable) return;
    const mod = speechModuleRef.current;
    if (!mod || !mod.addListener) return;
    const subResult = mod.addListener('result', onSpeechResult);
    // «end»/«error»: сервис мог не начать слушать или оборвался — не оставляем
    // пульсирующую кнопку записи навсегда.
    const subEnd = mod.addListener('end', () => setRecording(false));
    const subError = mod.addListener('error', () => setRecording(false));
    return () => {
      subResult.remove();
      subEnd.remove();
      subError.remove();
    };
  }, [speechAvailable]);

  const pickImage = async (source: 'camera' | 'library') => {
    if (busy) return;
    try {
      if (source === 'camera') {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (!permission.granted) return;
      } else {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) return;
      }

      const result =
        source === 'camera'
          ? await ImagePicker.launchCameraAsync({
              mediaTypes: ['images'],
              quality: 0.5,
              allowsEditing: false,
            })
          : await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ['images'],
              quality: 0.5,
              allowsEditing: false,
            });

      if (result.canceled || !result.assets?.length) return;
      const asset = result.assets[0];

      // Compress before sending to the LLM: resize to 800 px wide, JPEG 0.35 quality (~40–80 KB).
      let compressed = await ImageManipulator.manipulateAsync(
        asset.uri,
        [{ resize: { width: 800 } }],
        { compress: 0.35, format: ImageManipulator.SaveFormat.JPEG, base64: true }
      );
      if (!compressed.base64) return;

      // Контроль веса: если Base64 > 250 KB — пересжимаем агрессивно (width 600, q=0.3).
      // Это снимает метаданные EXIF и гарантирует попадание в лимиты API.
      const approxKb = Math.round((compressed.base64.length * 3) / 4 / 1024);
      if (approxKb > 250) {
        const recompressed = await ImageManipulator.manipulateAsync(
          asset.uri,
          [{ resize: { width: 600 } }],
          { compress: 0.3, format: ImageManipulator.SaveFormat.JPEG, base64: true }
        );
        if (recompressed.base64) compressed = recompressed;
      }
      if (!compressed.base64) return;

      setAttachment({
        uri: asset.uri,
        base64: compressed.base64,
        mimeType: 'image/jpeg',
      });
    } catch {
      // Пользователь отменил или нет прав — тихо выходим.
    }
  };

  const send = async (text: string) => {
    const question = text.trim();
    const photo = attachment;
    if ((!question && !photo) || busy) return;

    setDraft('');
    setAttachment(null);
    setBusy(true);

    // Контекст для ИИ считаем в момент отправки, а не в подписке на store:
    // эти селекторы возвращают новые строки/массивы и ломали бы сравнение
    // по ссылке в zustand v5 (бесконечная перерисовка).
    // pushChatAsk добавляет вопрос и возвращает историю ДО него: текущий
    // вопрос уходит в LLM ровно один раз — последним сообщением запроса.
    const snapshot = useAppStore.getState();
    const history = pushChatAsk({
      id: `u-${chatId()}`,
      role: 'user',
      text: question || t('chat.photoQuestion'),
      imageUri: photo?.uri,
    });

    try {
      const profile = getProfile(profileId);
      const insights = insightsForProfile(profile, locale);
      const extras = {
        budgetBlock: selectBudgetBlock(snapshot, locale),
        goalBlock: selectGoalBlock(snapshot, locale),
        history,
        locale,
        ageGroup: settings.ageGroup,
        age: settings.age,
      };

      const result = photo
        ? await answerPhotoQuestion(
            question || t('chat.photoQuestionLong'),
            photo.base64,
            photo.mimeType,
            profile,
            insights,
            extras
          )
        : await answerQuestion(question, profile, insights, extras);

      pushChat({
        id: `a-${chatId()}`,
        role: 'assistant',
        text: result.text,
        blocked: result.blocked,
      });
    } catch {
      pushChat({
        id: `a-${chatId()}`,
        role: 'assistant',
        text: t('chat.error'),
      });
    } finally {
      setBusy(false);
    }
  };

  const canSend = !busy && (draft.trim().length > 0 || Boolean(attachment));

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}>
      <View style={[styles.header, { paddingTop: Math.max(insets.top, Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0) + 12 }]}>
        <Mascot size={44} mood={busy ? 'think' : 'happy'} />
        <View style={styles.headerText}>
          <Text style={styles.kicker} numberOfLines={1}>
            {t('chat.kicker')}
          </Text>
          <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
            {t('chat.title')}
          </Text>
        </View>
        <Pill
          label={isAiOnline ? t('chat.online') : t('chat.local')}
          tone={isAiOnline ? 'emerald' : 'muted'}
          icon={isAiOnline ? 'flash-outline' : 'cloud-offline-outline'}
        />
      </View>

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.thread}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}>
        <View style={styles.introCard}>
          <View style={styles.introHead}>
            <Ionicons name="shield-checkmark" size={16} color={palette.emeraldDark} />
            <Text style={styles.introTitle}>
              {isAiOnline ? t('chat.introOnlineTitle') : t('chat.introLocalTitle')}
            </Text>
          </View>
          <Text style={styles.introText}>
            {isAiOnline
              ? t('chat.introOnlineText')
              : t('chat.introLocalText')}
          </Text>
        </View>

        <Text style={styles.demosLabel}>{t('chat.demosLabel')}</Text>
        <View style={styles.demos}>
          {DEMOS.map((item) => (
            <Pressable
              key={item.labelKey}
              onPress={() => send(t(item.labelKey))}
              disabled={busy}
              style={({ pressed }) => [styles.demoChip, pressed && { opacity: 0.68 }]}>
              <Ionicons name={item.icon as any} size={14} color={palette.indigo} />
              <Text style={styles.demoText}>{t(item.labelKey)}</Text>
            </Pressable>
          ))}
        </View>

        {chat.map((message) => {
          const mine = message.role === 'user';
          const displayText = message.id === 'hello' && message.role === 'assistant'
            ? translate(locale, 'fallback.hello')
            : message.text;
          return (
            <View key={message.id} style={[styles.messageRow, mine && styles.messageRowMine]}>
              {!mine ? <Mascot size={28} /> : null}
              <View style={[styles.bubble, mine ? styles.bubbleMine : styles.bubbleBot]}>
                {message.imageUri ? (
                  <Image source={{ uri: message.imageUri }} style={styles.bubbleImage} />
                ) : null}
                <Text style={[styles.messageText, mine && styles.messageTextMine]}>
                  {displayText}
                </Text>
              </View>
            </View>
          );
        })}

        {busy ? (
          <View style={styles.messageRow}>
            <Mascot size={28} mood="think" />
            <View style={[styles.bubble, styles.bubbleBot, styles.typing]}>
              <TypingDots />
              <Text style={styles.typingText}>
                {attachment ? t('chat.typingPhoto') : t('chat.typingText')}
              </Text>
            </View>
          </View>
        ) : null}

        <GhostButton
          title={t('chat.clear')}
          onPress={() => clearChat(locale)}
          icon="refresh-outline"
          tone="emerald"
        />
      </ScrollView>

      <View style={[styles.composer, { paddingBottom: Math.max(insets.bottom, 10) }]}>
        {attachment ? (
          <View style={styles.previewRow}>
            <Image source={{ uri: attachment.uri }} style={styles.preview} />
            <View style={styles.previewText}>
              <Text style={styles.previewTitle}>{t('chat.photoAttached')}</Text>
              <Text style={styles.previewHint}>{t('chat.photoHint')}</Text>
            </View>
            <Pressable onPress={() => setAttachment(null)} style={styles.previewClose}>
              <Ionicons name="close" size={16} color={palette.muted} />
            </Pressable>
          </View>
        ) : null}

        <View style={styles.inputRow}>
          <Pressable
            onPress={() => pickImage('camera')}
            disabled={busy}
            style={({ pressed }) => [
              styles.attach,
              pressed && { opacity: 0.7 },
              busy && { opacity: 0.5 },
            ]}>
            <Ionicons name="camera-outline" size={21} color={palette.emeraldDark} />
          </Pressable>
          <Pressable
            onPress={() => pickImage('library')}
            disabled={busy}
            style={({ pressed }) => [
              styles.attach,
              pressed && { opacity: 0.7 },
              busy && { opacity: 0.5 },
            ]}>
            <Ionicons name="image-outline" size={21} color={palette.emeraldDark} />
          </Pressable>

          <TextInput
            style={styles.input}
            placeholder={attachment ? t('chat.inputPhoto') : t('chat.input')}
            placeholderTextColor={palette.subtle}
            value={draft}
            onChangeText={(text) => {
              setDraft(text);
              if (recording && text.trim().length > 0) stopRecording();
            }}
            onSubmitEditing={() => send(draft)}
            returnKeyType="send"
            editable={!busy}
            maxLength={1000}
            multiline
          />
          {recording ? (
            <Pressable onPress={stopRecording} style={({ pressed }) => [pressed && { opacity: 0.7 }]}>
              <Animated.View
                style={[
                  styles.mic,
                  styles.micActive,
                  { opacity: pulseOpacity },
                ]}>
                <Ionicons name="mic" size={20} color={palette.onAccent} />
              </Animated.View>
            </Pressable>
          ) : speechAvailable && draft.trim().length === 0 ? (
            <Pressable
              onPress={startRecording}
              disabled={busy}
              style={({ pressed }) => [
                styles.mic,
                pressed && { opacity: 0.7 },
                busy && { opacity: 0.5 },
              ]}>
              <Ionicons name="mic-outline" size={20} color={palette.emeraldDark} />
            </Pressable>
          ) : !speechAvailable && draft.trim().length === 0 ? (
            // Модуль недоступен (Expo Go/веб): микрофон виден, но не активен —
            // фича не «пропадает» молча.
            <View
              accessibilityLabel={t('chat.micUnavailable')}
              style={styles.mic}>
              <Ionicons name="mic-off-outline" size={20} color={palette.subtle} />
            </View>
          ) : (
            <Pressable
              onPress={() => send(draft)}
              disabled={!canSend}
              style={({ pressed }) => [
                styles.send,
                !canSend && styles.sendDisabled,
                pressed && { opacity: 0.8 },
              ]}>
              <Ionicons name="arrow-up" size={20} color={palette.onAccent} />
            </Pressable>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const makeStyles = (palette: Palette) => StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingBottom: 12,
    backgroundColor: palette.bg,
  },
  headerText: {
    flex: 1,
    gap: 1,
  },
  kicker: {
    fontSize: 10,
    letterSpacing: 1.2,
    fontWeight: '800',
    color: palette.emeraldDark,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: palette.ink,
    letterSpacing: -0.4,
    flexShrink: 1,
  },
  thread: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 10,
  },
  introCard: {
    backgroundColor: palette.emeraldSoft,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: palette.emeraldSoft,
    padding: 14,
    gap: 6,
  },
  introHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  introTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: palette.emeraldDark,
  },
  introText: {
    fontSize: 12,
    lineHeight: 18,
    color: palette.emeraldDark,
  },
  demosLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: palette.muted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 4,
  },
  demos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 4,
  },
  demoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: palette.paper,
    borderWidth: 1,
    borderColor: palette.indigoSoft,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  demoText: {
    fontSize: 12,
    fontWeight: '700',
    color: palette.indigo,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  messageRowMine: {
    justifyContent: 'flex-end',
  },
  bubble: {
    maxWidth: '84%',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 11,
    gap: 4,
  },
  bubbleMine: {
    backgroundColor: palette.emerald,
    borderBottomRightRadius: 6,
  },
  bubbleBot: {
    backgroundColor: palette.paper,
    borderWidth: 1,
    borderColor: palette.line,
    borderBottomLeftRadius: 6,
    ...cardShadow,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
    color: palette.ink,
  },
  messageTextMine: {
    color: palette.onAccent,
  },
  typing: {
    paddingVertical: 10,
  },
  typingText: {
    fontSize: 13,
    color: palette.muted,
    fontStyle: 'italic',
  },
  composer: {
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 10,
    backgroundColor: palette.paper,
    borderTopWidth: 1,
    borderTopColor: palette.line,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  attach: {
    width: 42,
    height: 46,
    borderRadius: 14,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    minHeight: 46,
    maxHeight: 110,
    borderWidth: 1,
    borderColor: palette.line,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: palette.ink,
    backgroundColor: palette.surface,
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: palette.surface,
    borderRadius: 14,
    padding: 8,
  },
  preview: {
    width: 46,
    height: 46,
    borderRadius: 10,
    backgroundColor: palette.line,
  },
  previewText: {
    flex: 1,
    gap: 1,
  },
  previewTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: palette.ink,
  },
  previewHint: {
    fontSize: 11,
    color: palette.muted,
  },
  previewClose: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.paper,
  },
  bubbleImage: {
    width: 190,
    height: 190,
    borderRadius: 12,
    marginBottom: 4,
    backgroundColor: palette.line,
  },
  mic: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micActive: {
    backgroundColor: palette.emerald,
  },
  send: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: palette.emerald,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendDisabled: {
    backgroundColor: palette.subtle,
  },
});
