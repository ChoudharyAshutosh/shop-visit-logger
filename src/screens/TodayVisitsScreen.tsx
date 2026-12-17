import React, { useMemo } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useQueryClient } from '@tanstack/react-query';
import { OfflineNotice } from '../components/OfflineNotice';
import { PrimaryButton } from '../components/PrimaryButton';
import { VisitList } from '../components/VisitList';
import { useRetryVisit, useTodayVisits } from '../data/visitQueries';
import { todayVisitsKey } from '../data/visitKeys';
import type { RootStackParamList } from '../navigation/types';
import { colors } from '../theme';
import { styles } from './TodayVisitsScreen.styles';
import type { Visit } from '../types/visit';

type Props = NativeStackScreenProps<RootStackParamList, 'TodayVisits'>;
const noVisits: Visit[] = [];

export function TodayVisitsScreen({ navigation }: Props) {
  const queryClient = useQueryClient();
  const visitsQuery = useTodayVisits();
  const retryMutation = useRetryVisit();
  const visits = visitsQuery.data ?? noVisits;
  const syncedCount = useMemo(
    () => visits.filter(visit => visit.syncStatus === 'synced').length,
    [visits],
  );

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <OfflineNotice />
      <View style={styles.summary}>
        <View>
          <Text style={styles.eyebrow}>YOUR ROUTE, AT A GLANCE</Text>
          <Text style={styles.heading}>Good work today.</Text>
          <Text style={styles.subheading}>
            {syncedCount} of {visits.length} visits sent
          </Text>
        </View>
        <View style={styles.countBubble}>
          <Text style={styles.count}>{visits.length}</Text>
          <Text style={styles.countLabel}>TODAY</Text>
        </View>
      </View>

      {visitsQuery.isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.green} />
          <Text style={styles.loading}>Loading visits…</Text>
        </View>
      ) : visitsQuery.isError ? (
        <View style={styles.errorState}>
          <Text style={styles.errorTitle}>Couldn’t load today’s visits</Text>
          <Text style={styles.errorCopy}>{visitsQuery.error.message}</Text>
          <Pressable onPress={() => visitsQuery.refetch()}>
            <Text style={styles.retryLoad}>Try again</Text>
          </Pressable>
        </View>
      ) : (
        <VisitList
          visits={visits}
          onRetry={id => retryMutation.mutate(id)}
          retryingId={
            retryMutation.isPending ? retryMutation.variables : undefined
          }
          refreshing={visitsQuery.isRefetching}
          onRefresh={() =>
            queryClient.invalidateQueries({ queryKey: todayVisitsKey })
          }
        />
      )}

      <View style={styles.action}>
        <PrimaryButton
          label="＋  Log a visit"
          onPress={() => navigation.navigate('LogVisit')}
        />
      </View>
    </SafeAreaView>
  );
}
