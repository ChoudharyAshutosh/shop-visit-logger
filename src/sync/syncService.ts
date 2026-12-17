import { visitRepository } from '../data/visitRepository';
import { sendVisitToEndpoint } from './syncEndpoint';

let syncInFlight: Promise<void> | undefined;
let retryTimer: ReturnType<typeof setTimeout> | undefined;

export function syncPendingVisits(
  options: { retryFailedNow?: boolean } = {},
): Promise<void> {
  if (syncInFlight) return syncInFlight;
  syncInFlight = runSync(options.retryFailedNow ?? false).finally(() => {
    syncInFlight = undefined;
  });
  return syncInFlight;
}

async function runSync(retryFailedNow: boolean): Promise<void> {
  try {
    const queue = await visitRepository.getQueued(retryFailedNow);
    for (const visit of queue) {
      try {
        await visitRepository.markSyncing(visit.id);
        await sendVisitToEndpoint(visit);
        await visitRepository.markSynced(visit.id);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Could not send this visit.';
        const attempt = visit.syncAttempts + 1;
        const delayMs = Math.min(
          1_000 * 2 ** Math.min(attempt - 1, 10),
          15 * 60 * 1_000,
        );
        try {
          await visitRepository.markFailed(
            visit.id,
            message,
            Date.now() + delayMs,
          );
        } catch (saveError) {
          console.warn('Could not update the visit sync status:', saveError);
        }
      }
    }
  } catch (error) {
    console.warn('Visit sync could not run:', error);
  } finally {
    await scheduleNextRetry();
  }
}

async function scheduleNextRetry(): Promise<void> {
  if (retryTimer) clearTimeout(retryTimer);
  try {
    const nextRetryAt = await visitRepository.getNextRetryAt();
    if (nextRetryAt === null) return;
    retryTimer = setTimeout(() => {
      syncPendingVisits().catch(error =>
        console.warn('Scheduled visit retry failed:', error),
      );
    }, Math.max(0, nextRetryAt - Date.now()));
  } catch (error) {
    console.warn('Could not schedule the next visit retry:', error);
  }
}
