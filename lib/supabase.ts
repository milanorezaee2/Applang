import { createClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';
import { SUPABASE_PUBLIC_ANON_KEY, SUPABASE_PUBLIC_URL } from '@/lib/supabaseConfig';
import { createChatServiceAuthStorage } from './chatServiceAuthStorage';

const FALLBACK_URL = 'https://placeholder.supabase.co';
const FALLBACK_KEY = 'placeholder-anon-key';

const rawUrl = SUPABASE_PUBLIC_URL;
const rawKey = SUPABASE_PUBLIC_ANON_KEY;

let supabaseUrl = rawUrl;
let supabaseAnonKey = rawKey;

// `createClient` throws synchronously if the URL is missing/empty or malformed.
// That throw happens at module-import time (before the app even renders), so it
// must never be allowed to escape — otherwise it crashes the whole app on launch
// with no readable error. Validate up front and fall back to safe placeholders.
try {
  if (!supabaseUrl) {
    throw new Error('EXPO_PUBLIC_SUPABASE_URL is empty');
  }
  // Throws TypeError if not a valid absolute URL.
  // eslint-disable-next-line no-new
  new URL(supabaseUrl);
} catch (error) {
  console.error(
    '[supabase] Invalid or missing EXPO_PUBLIC_SUPABASE_URL, falling back to placeholder. ' +
      'Supabase features will not work until this is fixed.',
    error
  );
  supabaseUrl = FALLBACK_URL;
}

if (!supabaseAnonKey) {
  console.error(
    '[supabase] Missing EXPO_PUBLIC_SUPABASE_ANON_KEY, falling back to placeholder. ' +
      'Supabase features will not work until this is fixed.'
  );
  supabaseAnonKey = FALLBACK_KEY;
}

const serverMemoryStorage = new Map<string, string>();
const webSafeStorage = {
  async getItem(key: string) {
    if (typeof window !== 'undefined') {
      try {
        return window.localStorage.getItem(key);
      } catch {
        return serverMemoryStorage.get(key) ?? null;
      }
    }
    return serverMemoryStorage.get(key) ?? null;
  },
  async setItem(key: string, value: string) {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(key, value);
        return;
      } catch {
        serverMemoryStorage.set(key, value);
        return;
      }
    }
    serverMemoryStorage.set(key, value);
  },
  async removeItem(key: string) {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(key);
        return;
      } catch {
        serverMemoryStorage.delete(key);
        return;
      }
    }
    serverMemoryStorage.delete(key);
  },
};

const authOptions = {
  persistSession: true,
  autoRefreshToken: true,
  detectSessionInUrl: false,
  storage: Platform.OS === 'web' ? webSafeStorage : createChatServiceAuthStorage(),
};

// Every Supabase call gets a hard deadline: on a stalled connection (no VPN, blocked host) an
// unbounded fetch kept auth locks and screen work waiting for half a minute — the old "cards open
// late" problem. A timed-out request now fails fast and local data keeps the app usable.
const SUPABASE_FETCH_TIMEOUT_MS = 8000;
const timedFetch: typeof fetch = (input, init) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SUPABASE_FETCH_TIMEOUT_MS);
  const external = init?.signal;
  const onAbort = () => controller.abort();
  if (external) {
    if (external.aborted) controller.abort();
    else external.addEventListener('abort', onAbort);
  }
  return fetch(input, { ...init, signal: controller.signal }).finally(() => {
    clearTimeout(timer);
    if (external) external.removeEventListener('abort', onAbort);
  });
};

function createSafeClient() {
  try {
    return createClient(supabaseUrl, supabaseAnonKey, {
      auth: authOptions,
      global: { fetch: timedFetch },
    });
  } catch (error) {
    console.error(
      '[supabase] createClient threw unexpectedly, falling back to placeholder client.',
      error
    );
    return createClient(FALLBACK_URL, FALLBACK_KEY, {
      auth: authOptions,
      global: { fetch: timedFetch },
    });
  }
}

export const supabase = createSafeClient();
