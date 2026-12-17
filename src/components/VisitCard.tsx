import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { Visit } from '../types/visit';
import { OUTCOME_LABELS } from '../types/visit';
import { SyncStatusBadge } from './SyncStatusBadge';
import { styles } from './VisitCard.styles';

type Props = { visit: Visit; onRetry: (id: string) => void; retrying: boolean };

export function VisitCard({ visit, onRetry, retrying }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.heading}>
          <Text style={styles.shopName}>{visit.shopName}</Text>
          <Text style={styles.time}>
            {new Date(visit.createdAt).toLocaleTimeString([], {
              hour: 'numeric',
              minute: '2-digit',
            })}
          </Text>
        </View>
        <View style={styles.outcome}>
          <Text style={styles.outcomeText}>
            {OUTCOME_LABELS[visit.outcome]}
          </Text>
        </View>
      </View>
      {visit.note ? <Text style={styles.note}>{visit.note}</Text> : null}
      <View style={styles.statusRow}>
        <SyncStatusBadge status={visit.syncStatus} />
        {visit.syncStatus === 'failed' ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => onRetry(visit.id)}
            disabled={retrying}
            hitSlop={8}
          >
            <Text style={[styles.retry, retrying && styles.retryDisabled]}>
              {retrying ? 'Trying again…' : 'Try again'}
            </Text>
          </Pressable>
        ) : null}
      </View>
      {visit.syncStatus === 'failed' && visit.syncError ? (
        <Text style={styles.error}>{visit.syncError}</Text>
      ) : null}
    </View>
  );
}
