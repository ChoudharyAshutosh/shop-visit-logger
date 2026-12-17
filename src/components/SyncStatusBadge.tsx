import React from 'react';
import { Text, View } from 'react-native';
import type { SyncStatus } from '../types/visit';
import { styles } from './SyncStatusBadge.styles';

const statusCopy: Record<SyncStatus, string> = {
  pending: 'Waiting to send',
  syncing: 'Sending…',
  synced: 'Sent',
  failed: 'Couldn’t send',
};

export function SyncStatusBadge({ status }: { status: SyncStatus }) {
  return (
    <View style={[styles.badge, styles[status]]}>
      <View style={[styles.dot, styles[`${status}Dot`]]} />
      <Text style={[styles.label, styles[`${status}Text`]]}>
        {statusCopy[status]}
      </Text>
    </View>
  );
}
