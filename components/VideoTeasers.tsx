import Ionicons from '@expo/vector-icons/Ionicons';
import { useCallback, useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { GhostButton, SectionTitle } from '@/components/ui';
import { type Palette } from '@/constants/theme';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';
import { useT } from '@/src/providers/LocaleProvider';

type VideoItem = {
  id: string;
  index: number;
  duration: string;
  titleKey: string;
  textKey: string;
  icon: 'wallet-outline' | 'pricetags-outline' | 'shield-checkmark-outline' | 'briefcase-outline';
};

const VIDEOS: VideoItem[] = [
  {
    id: 'first-income',
    index: 1,
    duration: '01:30',
    titleKey: 'learn.video.income.title',
    textKey: 'learn.video.income.text',
    icon: 'wallet-outline',
  },
  {
    id: 'shop-tricks',
    index: 2,
    duration: '02:15',
    titleKey: 'learn.video.shops.title',
    textKey: 'learn.video.shops.text',
    icon: 'pricetags-outline',
  },
  {
    id: 'card-safety',
    index: 3,
    duration: '01:50',
    titleKey: 'learn.video.security.title',
    textKey: 'learn.video.security.text',
    icon: 'shield-checkmark-outline',
  },
  {
    id: 'partner-chat',
    index: 4,
    duration: '03:00',
    titleKey: 'learn.video.experts.title',
    textKey: 'learn.video.experts.text',
    icon: 'briefcase-outline',
  },
];

/**
 * Секция «Видеоролики»: анонсы будущих выпусков с графитовыми обложками.
 * Тяжёлых файлов нет — нажатие открывает модалку о старте раздела.
 */
export function VideoTeasers({ onAskTreasurer }: { onAskTreasurer: () => void }) {
  const { palette, large } = useTheme();
  const { t } = useT();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);
  const ask = useCallback(() => {
    setOpen(false);
    onAskTreasurer();
  }, [onAskTreasurer]);

  return (
    <View style={styles.section}>
      <SectionTitle
        title={t('learn.videos')}
        hint={t('learn.videosHint', { count: VIDEOS.length })}
      />

      {VIDEOS.map((video) => {
        const title = t(video.titleKey);
        return (
          <Pressable
            key={video.id}
            onPress={() => setOpen(true)}
            accessibilityRole="button"
            accessibilityLabel={t('learn.video.a11y', { title, duration: video.duration })}
            style={({ pressed }) => [pressed && { opacity: 0.84 }]}>
            <View style={styles.videoCard}>
              <View style={styles.preview}>
                <View style={styles.playButton}>
                  <Ionicons name="play" size={large ? 22 : 18} color={palette.onAccent} />
                </View>
                <View style={styles.previewTop}>
                  <Text style={styles.previewIndex}>
                    {t('learn.video.episode', { index: video.index })}
                  </Text>
                  <View style={styles.soonPill}>
                    <Text style={styles.soonText}>{t('learn.video.soon')}</Text>
                  </View>
                </View>
                <View style={styles.previewBottom}>
                  <Ionicons name={video.icon} size={large ? 18 : 14} color={palette.heroInkSoft} />
                  <Text style={styles.timing}>{video.duration}</Text>
                </View>
              </View>

              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{title}</Text>
                <Text style={styles.cardText}>{t(video.textKey)}</Text>
              </View>
            </View>
          </Pressable>
        );
      })}

      <Modal visible={open} transparent animationType="fade" onRequestClose={close} statusBarTranslucent>
        <View style={styles.backdrop}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={close}
            accessibilityLabel={t('learn.video.closeA11y')}
          />
          <View style={styles.sheet} accessibilityViewIsModal>
            <View style={styles.sheetIcon}>
              <Ionicons name="videocam-outline" size={large ? 28 : 24} color={palette.onAccent} />
            </View>
            <Text style={styles.sheetTitle}>{t('learn.video.sheetTitle')}</Text>
            <Text style={styles.sheetText}>{t('learn.video.sheetText')}</Text>
            <Pressable
              onPress={ask}
              accessibilityRole="button"
              style={({ pressed }) => [styles.sheetPrimary, pressed && { opacity: 0.84 }]}>
              <Ionicons name="chatbubbles-outline" size={large ? 22 : 18} color={palette.onAccent} />
              <Text style={styles.sheetPrimaryText}>{t('learn.video.askTreasurer')}</Text>
            </Pressable>
            <GhostButton title={t('learn.video.close')} onPress={close} icon="close-outline" />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const makeStyles = (palette: Palette) =>
  StyleSheet.create({
    section: {
      gap: 12,
    },
    videoCard: {
      backgroundColor: palette.paper,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: palette.line,
      overflow: 'hidden',
    },
    // Обложка — графит Т-Банка, как hero-карточка: белый текст, жёлтый Play.
    preview: {
      backgroundColor: palette.heroFrom,
      padding: 16,
      minHeight: 132,
      justifyContent: 'space-between',
      gap: 12,
    },
    previewTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
    },
    previewIndex: {
      fontSize: 11,
      lineHeight: 15,
      fontWeight: '700',
      letterSpacing: 0.6,
      textTransform: 'uppercase',
      color: palette.heroInkSoft,
    },
    soonPill: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 999,
      backgroundColor: 'rgba(255,255,255,0.14)',
    },
    soonText: {
      fontSize: 11,
      lineHeight: 15,
      fontWeight: '700',
      color: palette.heroInk,
    },
    playButton: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: palette.emerald,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'flex-start',
    },
    previewBottom: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    timing: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: '600',
      color: palette.heroInkSoft,
    },
    cardBody: {
      padding: 16,
      gap: 4,
    },
    cardTitle: {
      fontSize: 15,
      lineHeight: 20,
      fontWeight: '800',
      color: palette.ink,
    },
    cardText: {
      fontSize: 13,
      lineHeight: 18,
      color: palette.muted,
    },
    backdrop: {
      flex: 1,
      backgroundColor: 'rgba(18,20,24,0.56)',
      justifyContent: 'center',
      padding: 20,
    },
    sheet: {
      backgroundColor: palette.paper,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: palette.line,
      padding: 20,
      gap: 12,
    },
    sheetIcon: {
      width: 48,
      height: 48,
      borderRadius: 16,
      backgroundColor: palette.emerald,
      alignItems: 'center',
      justifyContent: 'center',
    },
    sheetTitle: {
      fontSize: 17,
      lineHeight: 22,
      fontWeight: '800',
      color: palette.ink,
    },
    sheetText: {
      fontSize: 14,
      lineHeight: 20,
      color: palette.muted,
    },
    sheetPrimary: {
      minHeight: 48,
      borderRadius: 14,
      backgroundColor: palette.emerald,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    sheetPrimaryText: {
      fontSize: 14,
      lineHeight: 18,
      fontWeight: '700',
      color: palette.onAccent,
    },
  });
