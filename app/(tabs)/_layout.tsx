import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { StyleSheet, View, type ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/src/providers/ThemeProvider';
import { useT } from '@/src/providers/LocaleProvider';

type IconName = ComponentProps<typeof Ionicons>['name'];

function TabIcon({
  name,
  color,
  focused,
  size,
}: {
  name: IconName;
  color: ColorValue;
  focused: boolean;
  size: number;
}) {
  const { palette } = useTheme();
  const resolvedColor = typeof color === 'string' ? color : palette.subtle;
  return (
    <View
      style={[
        styles.iconWrap,
        { width: size * 2.1, height: size * 1.43 },
        focused && { backgroundColor: palette.emeraldSoft },
      ]}>
      <Ionicons name={name} size={size} color={focused ? palette.emeraldDark : resolvedColor} />
    </View>
  );
}

export default function TabLayout() {
  const { palette, large } = useTheme();
  const { t } = useT();
  const insets = useSafeAreaInsets();
  // Табы растут вместе с текстом: в режиме для слабовидящих подпись и иконка крупнее.
  const tabBarHeight = (large ? 78 : 62) + insets.bottom;
  const tabIconSize = large ? 26 : 21;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: palette.bg },
        tabBarActiveTintColor: palette.emeraldDark,
        tabBarInactiveTintColor: palette.subtle,
        tabBarStyle: {
          height: tabBarHeight,
          paddingTop: 8,
          paddingBottom: insets.bottom + 6,
          backgroundColor: palette.paper,
          borderTopColor: palette.line,
          borderTopWidth: large ? 2 : StyleSheet.hairlineWidth,
          elevation: 0,
        },
        tabBarLabelStyle: large ? styles.labelLarge : styles.label,
        tabBarItemStyle: styles.item,
        tabBarHideOnKeyboard: true,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs.feed'),
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name="sparkles" color={color} focused={focused} size={tabIconSize} />
          ),
        }}
      />
      <Tabs.Screen
        name="goal"
        options={{
          title: t('tabs.goal'),
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name="flag" color={color} focused={focused} size={tabIconSize} />
          ),
        }}
      />
      <Tabs.Screen
        name="learn"
        options={{
          title: t('tabs.learn'),
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name="book" color={color} focused={focused} size={tabIconSize} />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: t('tabs.chat'),
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name="chatbubbles" color={color} focused={focused} size={tabIconSize} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t('tabs.profile'),
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name="person" color={color} focused={focused} size={tabIconSize} />
          ),
        }}
      />
      <Tabs.Screen name="settings" options={{ title: t('tabs.settings'), tabBarIcon: ({ color, focused }) => <TabIcon name="settings-outline" color={color} focused={focused} size={tabIconSize} /> }} />
    </Tabs>
  );
}

// Подписи табов не подчиняются defaultProps Text — задаём крупный вариант вручную.
const styles = StyleSheet.create({
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  label: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
  labelLarge: {
    fontSize: 12.5,
    fontWeight: '700',
    marginTop: 2,
  },
  item: {
    paddingVertical: 2,
  },
});
