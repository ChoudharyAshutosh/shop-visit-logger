import { getDatabase } from './database';
import type { NewVisit, SyncStatus, Visit } from '../types/visit';

type VisitRow = {
  id: string;
  shop_name: string;
  outcome: Visit['outcome'];
  note: string;
  created_at: number;
  sync_status: SyncStatus;
  sync_attempts: number;
  sync_error: string | null;
  next_retry_at: number;
};

const mapVisit = (row: VisitRow): Visit => ({
  id: row.id,
  shopName: row.shop_name,
  outcome: row.outcome,
  note: row.note,
  createdAt: row.created_at,
  syncStatus: row.sync_status,
  syncAttempts: row.sync_attempts,
  syncError: row.sync_error,
});

export const visitRepository = {
  async create(input: NewVisit): Promise<Visit> {
    const db = await getDatabase();
    const visit: Visit = {
      ...input,
      id: `${Date.now().toString(36)}-${Math.random()
        .toString(36)
        .slice(2, 10)}`,
      createdAt: Date.now(),
      syncStatus: 'pending',
      syncAttempts: 0,
      syncError: null,
    };
    await db.executeSql(
      'INSERT INTO visits (id, shop_name, outcome, note, created_at, sync_status, sync_attempts, next_retry_at) VALUES (?, ?, ?, ?, ?, ?, ?, 0)',
      [
        visit.id,
        visit.shopName,
        visit.outcome,
        visit.note,
        visit.createdAt,
        visit.syncStatus,
        visit.syncAttempts,
      ],
    );
    return visit;
  },

  async getToday(): Promise<Visit[]> {
    const db = await getDatabase();
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    const [result] = await db.executeSql(
      'SELECT * FROM visits WHERE created_at >= ? AND created_at < ? ORDER BY created_at DESC',
      [start.getTime(), end.getTime()],
    );
    return (result.rows.raw() as VisitRow[]).map(mapVisit);
  },

  async getQueued(retryFailedNow = false): Promise<Visit[]> {
    const db = await getDatabase();
    const [result] = await db.executeSql(
      "SELECT * FROM visits WHERE sync_status = 'pending' OR (sync_status = 'failed' AND (? = 1 OR next_retry_at <= ?)) ORDER BY created_at ASC",
      [retryFailedNow ? 1 : 0, Date.now()],
    );
    return (result.rows.raw() as VisitRow[]).map(mapVisit);
  },

  async getNextRetryAt(): Promise<number | null> {
    const db = await getDatabase();
    const [result] = await db.executeSql(
      "SELECT MIN(next_retry_at) AS next_retry_at FROM visits WHERE sync_status = 'failed'",
    );
    const nextRetryAt = (
      result.rows.item(0) as { next_retry_at: number | null } | undefined
    )?.next_retry_at;
    return typeof nextRetryAt === 'number' ? nextRetryAt : null;
  },

  async markSyncing(id: string): Promise<void> {
    const db = await getDatabase();
    await db.executeSql(
      "UPDATE visits SET sync_status = 'syncing', sync_attempts = sync_attempts + 1, sync_error = NULL WHERE id = ?",
      [id],
    );
  },

  async markSynced(id: string): Promise<void> {
    const db = await getDatabase();
    await db.executeSql(
      "UPDATE visits SET sync_status = 'synced', sync_error = NULL, next_retry_at = 0 WHERE id = ?",
      [id],
    );
  },

  async markFailed(
    id: string,
    error: string,
    nextRetryAt: number,
  ): Promise<void> {
    const db = await getDatabase();
    await db.executeSql(
      "UPDATE visits SET sync_status = 'failed', sync_error = ?, next_retry_at = ? WHERE id = ?",
      [error, nextRetryAt, id],
    );
  },

  async resetForRetry(id: string): Promise<void> {
    const db = await getDatabase();
    await db.executeSql(
      "UPDATE visits SET sync_status = 'pending', sync_error = NULL, next_retry_at = 0 WHERE id = ? AND sync_status = 'failed'",
      [id],
    );
  },
};
