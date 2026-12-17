import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { visitRepository } from './visitRepository';
import type { NewVisit } from '../types/visit';
import { syncPendingVisits } from '../sync/syncService';
import { todayVisitsKey } from './visitKeys';

export { todayVisitsKey } from './visitKeys';

export function useTodayVisits() {
  return useQuery({
    queryKey: todayVisitsKey,
    queryFn: visitRepository.getToday,
  });
}

export function useSaveVisit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (visit: NewVisit) => visitRepository.create(visit),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: todayVisitsKey });
      syncPendingVisits()
        .then(() => queryClient.invalidateQueries({ queryKey: todayVisitsKey }))
        .catch(error => console.warn('Visit sync could not run:', error));
    },
  });
}

export function useRetryVisit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await visitRepository.resetForRetry(id);
      await syncPendingVisits();
    },
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: todayVisitsKey }),
  });
}
