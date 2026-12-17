export type VisitOutcome = 'sale' | 'follow_up' | 'no_order';
export type SyncStatus = 'pending' | 'syncing' | 'synced' | 'failed';

export type Visit = {
  id: string;
  shopName: string;
  outcome: VisitOutcome;
  note: string;
  createdAt: number;
  syncStatus: SyncStatus;
  syncAttempts: number;
  syncError: string | null;
};

export type NewVisit = Pick<Visit, 'shopName' | 'outcome' | 'note'>;

export const OUTCOME_LABELS: Record<VisitOutcome, string> = {
  sale: 'Sale made',
  follow_up: 'Follow up',
  no_order: 'No order',
};
