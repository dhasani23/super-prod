// Stub sync model for React version
export type SyncProvider = 'WEBDAV' | 'DROPBOX' | 'GOOGLE_DRIVE';

export interface SyncConfig {
  provider: SyncProvider;
  isEnabled: boolean;
  [key: string]: any;
}

export interface AppDataCompleteLegacy {
  [key: string]: any;
}

