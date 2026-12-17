import React from 'react';
import NetInfo from '@react-native-community/netinfo';
import { Text, View } from 'react-native';
import { styles } from './OfflineNotice.styles';

export function OfflineNotice() {
  const state = NetInfo.useNetInfo();
  const offline =
    state.isConnected === false || state.isInternetReachable === false;
  if (!offline) return null;
  return (
    <View style={styles.notice}>
      <Text style={styles.icon}>●</Text>
      <Text style={styles.text}>
        No internet · visits are saved here and will send later
      </Text>
    </View>
  );
}
