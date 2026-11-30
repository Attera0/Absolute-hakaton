import { Link, Stack } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';
import { useT } from '@/src/providers/LocaleProvider';

export default function NotFoundScreen() {
  const { t } = useT();
  const { palette, large } = useTheme();
  const st = useMemo(() => scaleStyles(styles, large), [large]);
  return (
    <>
      <Stack.Screen options={{ title: t('notFound.title') }} />
      <View style={st.container}>
        <Text style={st.title}>{t('notFound.text')}</Text>

        <Link href="/" style={st.link}>
          <Text style={[st.linkText, { color: palette.emeraldDark }]}>
            {t('notFound.link')}
          </Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
