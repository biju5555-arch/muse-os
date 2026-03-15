import { Stack } from 'expo-router';
import { colors } from '../../../src/theme/colors';

export default function MuseLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.bgSecondary },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: { fontWeight: '700', color: colors.museAmber },
        contentStyle: { backgroundColor: colors.bgPrimary },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Writer\'s Muse' }} />
      <Stack.Screen name="heroes" options={{ title: 'Epic Heroes' }} />
      <Stack.Screen name="hero-detail" options={{ title: 'Hero Detail' }} />
      <Stack.Screen name="creation-myths" options={{ title: 'Creation Myths' }} />
      <Stack.Screen name="pantheon" options={{ title: 'Deity Pantheon' }} />
      <Stack.Screen name="world-builder" options={{ title: 'World Builder' }} />
      <Stack.Screen name="character-forge" options={{ title: 'Character Forge' }} />
      <Stack.Screen name="story-seeds" options={{ title: 'Story Seeds' }} />
      <Stack.Screen name="story-architect" options={{ title: 'Story Architect' }} />
    </Stack>
  );
}
