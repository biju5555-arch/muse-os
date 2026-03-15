import React from 'react';
import { FlatList, View, Text, StyleSheet, RefreshControl } from 'react-native';
import { colors } from '../../src/theme/colors';
import { typography } from '../../src/theme/typography';
import { borderRadius, spacing } from '../../src/theme/spacing';
import { useStatus } from '../../src/api/status';
import LoadingSpinner from '../../src/components/ui/LoadingSpinner';
import ErrorMessage from '../../src/components/ui/ErrorMessage';
import type { StatusItem } from '../../src/api/types';

function getStatusColor(status: string): string {
  switch (status) {
    case 'OK': return colors.statusOk;
    case 'ERROR': return colors.statusError;
    case 'NOT SET': return colors.statusError;
    case 'OFFLINE': return colors.statusError;
    case 'EMPTY': return colors.statusWarn;
    default: return colors.textMuted;
  }
}

function StatusRow({ item }: { item: StatusItem }) {
  const statusColor = getStatusColor(item.status);
  return (
    <View style={styles.row}>
      <View style={styles.rowLeft}>
        <Text style={styles.component}>{item.component}</Text>
        <Text style={styles.detail}>{item.detail}</Text>
      </View>
      <View style={[styles.badge, { backgroundColor: statusColor + '20' }]}>
        <Text style={[styles.badgeText, { color: statusColor }]}>{item.status}</Text>
      </View>
    </View>
  );
}

export default function StatusScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useStatus();

  if (isLoading) return <LoadingSpinner message="Checking system status..." />;
  if (error) return <ErrorMessage message={error.message} onRetry={refetch} />;

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={data?.items ?? []}
      keyExtractor={(item) => item.component}
      renderItem={({ item }) => <StatusRow item={item} />}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={refetch}
          tintColor={colors.magenta}
        />
      }
      ListHeaderComponent={
        <Text style={styles.title}>System Status</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.magenta,
    marginBottom: spacing.lg,
  },
  row: {
    backgroundColor: colors.bgSecondary,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowLeft: {
    flex: 1,
    marginRight: spacing.md,
  },
  component: {
    ...typography.label,
    color: colors.textPrimary,
  },
  detail: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
