import type { Repo } from './repo';
import { LocalRepo } from './local/localRepo';
import { SheetsRepo } from './sheets/sheetsRepo';
import { IndexedDBBlobStore, LocalStorageKV } from './local/storage';

function createRepo(): Repo {
  const dataMode = (import.meta.env.VITE_DATA_MODE || '').toLowerCase();
  const scriptUrl =
    dataMode === 'local' ? '' : (import.meta.env.VITE_GOOGLE_SCRIPT_URL || '').trim();

  const kv = new LocalStorageKV();
  const blobs = new IndexedDBBlobStore();

  if (scriptUrl) {
    return new SheetsRepo(kv, blobs, scriptUrl);
  }

  return new LocalRepo(kv, blobs);
}

export const repo: Repo = createRepo();
