import React from 'react';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import { colors } from '../../src/theme/colors';
import { useLearnStats } from '../../src/api/learn';

function TabBarIcon({ name, color }: { name: string; color: string }) {
  // Simple text-based icons for cross-platform compatibility
  const icons: Record<string, string> = {
    ask: '?',
    graph: '◇',
    learn: '□',
    muse: '✦',
    status: '●',
  };
  return (
    <React.Fragment>
      {Platform.OS === 'web' ? (
        <span style={{ fontSize: 22, color, lineHeight: '28px' }}>{icons[name] || '•'}</span>
      ) : (
        <__Text style={{ fontSize: 22, color, lineHeight: 28 }}>{icons[name] || '•'}</__Text>
      )}
    </React.Fragment>
  );
}

// Use RN Text for native platforms
import { Text as __Text } from 'react-native';

export default function TabLayout() {
  const { data: stats } = useLearnStats();
  const dueCount = stats?.due_now ?? 0;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.magenta,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.bgSecondary,
          borderTopColor: colors.border,
          borderTopWidth: 1,
        },
        headerStyle: {
          backgroundColor: colors.bgSecondary,
        },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: {
          fontWeight: '700',
          color: colors.magenta,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Ask',
          tabBarIcon: ({ color }) => <TabBarIcon name="ask" color={color} />,
        }}
      />
      <Tabs.Screen
        name="graph"
        options={{
          title: 'Graph',
          tabBarIcon: ({ color }) => <TabBarIcon name="graph" color={color} />,
        }}
      />
      <Tabs.Screen
        name="learn"
        options={{
          title: 'Learn',
          tabBarIcon: ({ color }) => <TabBarIcon name="learn" color={color} />,
          tabBarBadge: dueCount > 0 ? dueCount : undefined,
          tabBarBadgeStyle: { backgroundColor: colors.magenta },
        }}
      />
      <Tabs.Screen
        name="muse"
        options={{
          title: 'Muse',
          headerShown: false,
          tabBarIcon: ({ color }) => <TabBarIcon name="muse" color={color} />,
        }}
      />
      <Tabs.Screen
        name="status"
        options={{
          title: 'Status',
          tabBarIcon: ({ color }) => <TabBarIcon name="status" color={color} />,
        }}
      />
    </Tabs>
  );
}
