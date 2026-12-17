import React, { useEffect } from 'react';
import { AppState, type AppStateStatus } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { useQueryClient } from '@tanstack/react-query';
import { getDatabase } from '../data/database';
import { syncPendingVisits } from './syncService';
import { todayVisitsKey } from '../data/visitKeys';

export function SyncProvider({ children }: React.PropsWithChildren) {
  const client = useQueryClient();

  useEffect(() => {
    let ready = false;
    let networkDebounce: ReturnType<typeof setTimeout> | undefined;
    const syncAndRefresh = () =>
      syncPendingVisits()
        .then(() => client.invalidateQueries({ queryKey: todayVisitsKey }))
        .catch(error => console.warn('Visit sync could not run:', error));
    getDatabase()
      .then(() => {
        ready = true;
        syncAndRefresh();
      })
      .catch(error =>
        console.warn('Visit database could not be opened:', error),
      );

    const networkSubscription = NetInfo.addEventListener(state => {
      if (ready && state.isConnected && state.isInternetReachable !== false) {
        if (networkDebounce) clearTimeout(networkDebounce);
        networkDebounce = setTimeout(() => {
          syncPendingVisits({ retryFailedNow: true })
            .then(() => client.invalidateQueries({ queryKey: todayVisitsKey }))
            .catch(error => console.warn('Visit sync could not run:', error));
        }, 500);
      }
    });
    const appStateSubscription = AppState.addEventListener(
      'change',
      (state: AppStateStatus) => {
        if (ready && state === 'active') syncAndRefresh();
      },
    );

    return () => {
      if (networkDebounce) clearTimeout(networkDebounce);
      networkSubscription();
      appStateSubscription.remove();
    };
  }, [client]);

  return <>{children}</>;
}
