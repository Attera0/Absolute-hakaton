import { UserAvatarArt } from '@/components/UserAvatarArt';
import { useSettings } from '@/src/providers/SettingsProvider';
import { Image } from 'react-native';

export function UserAvatar({ size = 80 }: { size?: number }) {
  const { settings } = useSettings();
  const style = { width: size, height: size, borderRadius: size / 2 };
  if (settings.avatarUri) return <Image source={{ uri: settings.avatarUri }} style={style} />;
  return <UserAvatarArt id={settings.avatarId} size={size} />;
}
