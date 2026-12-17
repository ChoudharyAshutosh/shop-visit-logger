import React from 'react';
import { FlatList, Text, View } from 'react-native';
import type { Visit } from '../types/visit';
import { VisitCard } from './VisitCard';
import { styles } from './VisitList.styles';

type Props = {
  visits: Visit[];
  onRetry: (id: string) => void;
  retryingId?: string;
  refreshing: boolean;
  onRefresh: () => void;
};

export function VisitList({
  visits,
  onRetry,
  retryingId,
  refreshing,
  onRefresh,
}: Props) {
  return (
    <FlatList
      data={visits}
      keyExtractor={visit => visit.id}
      renderItem={({ item }) => (
        <VisitCard
          visit={item}
          onRetry={onRetry}
          retrying={retryingId === item.id}
        />
      )}
      contentContainerStyle={visits.length ? styles.list : styles.emptyList}
      refreshing={refreshing}
      onRefresh={onRefresh}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🗒️</Text>
          <Text style={styles.emptyTitle}>No visits yet today</Text>
          <Text style={styles.emptyCopy}>
            Log your first shop visit to keep your day on track.
          </Text>
        </View>
      }
    />
  );
}
