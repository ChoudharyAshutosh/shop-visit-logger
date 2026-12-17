import {
  enablePromise,
  openDatabase,
  type SQLiteDatabase,
} from 'react-native-sqlite-storage';

let initialization: Promise<SQLiteDatabase> | undefined;

export function getDatabase(): Promise<SQLiteDatabase> {
  if (!initialization) {
    initialization = (async () => {
      enablePromise(true);
      const db = await openDatabase({
        name: 'field-visits.sqlite',
        location: 'default',
      });
      await db.executeSql(`
        CREATE TABLE IF NOT EXISTS visits (
          id TEXT PRIMARY KEY NOT NULL,
          shop_name TEXT NOT NULL,
          outcome TEXT NOT NULL,
          note TEXT NOT NULL DEFAULT '',
          created_at INTEGER NOT NULL,
          sync_status TEXT NOT NULL DEFAULT 'pending',
          sync_attempts INTEGER NOT NULL DEFAULT 0,
          sync_error TEXT,
          next_retry_at INTEGER NOT NULL DEFAULT 0
        )
      `);
      const [columns] = await db.executeSql('PRAGMA table_info(visits)');
      const existingColumns = columns.rows.raw() as Array<{ name: string }>;
      if (!existingColumns.some(column => column.name === 'next_retry_at')) {
        await db.executeSql(
          'ALTER TABLE visits ADD COLUMN next_retry_at INTEGER NOT NULL DEFAULT 0',
        );
      }
      // A process may be stopped while a request is in flight. Resume those
      // visits from the durable queue on the next launch.
      await db.executeSql(
        "UPDATE visits SET sync_status = 'pending' WHERE sync_status = 'syncing'",
      );
      await db.executeSql(
        'CREATE INDEX IF NOT EXISTS visits_created_at_idx ON visits(created_at)',
      );
      return db;
    })().catch(error => {
      initialization = undefined;
      throw error;
    });
  }
  return initialization;
}
