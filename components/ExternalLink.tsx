import { Link } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import type { ComponentProps } from 'react';
import { Platform } from 'react-native';

type LinkHref = ComponentProps<typeof Link>['href'];

export function ExternalLink(props: Omit<ComponentProps<typeof Link>, 'href'> & { href: string }) {
  const { href, ...rest } = props;
  return (
    <Link
      target="_blank"
      {...rest}
      href={href as LinkHref}
      onPress={(e) => {
        if (Platform.OS !== 'web') {
          // Не даём открыть внешний браузер на устройстве.
          e.preventDefault();
          // Открываем ссылку во встроенном браузере.
          WebBrowser.openBrowserAsync(href);
        }
      }}
    />
  );
}
