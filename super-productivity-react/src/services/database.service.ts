import { openDB } from 'idb';
import type { DBSchema, IDBPDatabase } from 'idb';

// Database schema matching Angular's IndexedDB structure
interface SuperProductivityDB extends DBSchema {
  tasks: {
    key: string;
    value: any;
  };
  projects: {
    key: string;
    value: any;
  };
  tags: {
    key: string;
    value: any;
  };
  notes: {
    key: string;
    value: any;
  };
  config: {
    key: string;
    value: any;
  };
  workContext: {
    key: string;
    value: any;
  };
  appState: {
    key: string;
    value: any;
  };
}

const DB_NAME = 'SUPER_PRODUCTIVITY';
const DB_VERSION = 1;

let dbInstance: IDBPDatabase<SuperProductivityDB> | null = null;

/**
 * Initialize IndexedDB database
 * Matches the Angular DatabaseService structure
 */
export async function initDatabase(): Promise<IDBPDatabase<SuperProductivityDB>> {
  if (dbInstance) {
    return dbInstance;
  }

  dbInstance = await openDB<SuperProductivityDB>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Create object stores if they don't exist
      const stores = [
        'tasks',
        'projects',
        'tags',
        'notes',
        'config',
        'workContext',
        'appState',
      ] as const;
      
      for (const storeName of stores) {
        if (!db.objectStoreNames.contains(storeName)) {
          db.createObjectStore(storeName);
        }
      }
    },
  });

  return dbInstance;
}

/**
 * Get database instance
 */
export async function getDatabase(): Promise<IDBPDatabase<SuperProductivityDB>> {
  if (!dbInstance) {
    return initDatabase();
  }
  return dbInstance;
}

/**
 * Save data to IndexedDB
 */
export async function saveToDb<K extends keyof SuperProductivityDB>(
  storeName: K,
  key: string,
  data: any
): Promise<void> {
  const db = await getDatabase();
  await db.put(storeName as any, data, key);
}

/**
 * Load data from IndexedDB
 */
export async function loadFromDb<K extends keyof SuperProductivityDB>(
  storeName: K,
  key: string
): Promise<any | undefined> {
  const db = await getDatabase();
  return db.get(storeName as any, key);
}

/**
 * Load all data from a store
 */
export async function loadAllFromDb<K extends keyof SuperProductivityDB>(
  storeName: K
): Promise<any[]> {
  const db = await getDatabase();
  return db.getAll(storeName as any);
}

/**
 * Delete data from IndexedDB
 */
export async function deleteFromDb<K extends keyof SuperProductivityDB>(
  storeName: K,
  key: string
): Promise<void> {
  const db = await getDatabase();
  await db.delete(storeName as any, key);
}

/**
 * Clear all data from a store
 */
export async function clearStore<K extends keyof SuperProductivityDB>(
  storeName: K
): Promise<void> {
  const db = await getDatabase();
  await db.clear(storeName as any);
}

export default {
  initDatabase,
  getDatabase,
  saveToDb,
  loadFromDb,
  loadAllFromDb,
  deleteFromDb,
  clearStore,
};
