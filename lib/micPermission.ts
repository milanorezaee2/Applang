import { AppState, Linking, Platform, type AppStateStatus } from 'react-native';

export type PermissionResponseLike = {
  granted: boolean;
  canAskAgain?: boolean;
  status?: string;
};

export type PermissionSource = 'auto' | 'user';

export type PermissionSlot = 'microphone' | 'notifications';

export type EnsurePermissionOptions = {
  slot?: PermissionSlot;
  getPermissionsAsync?: () => Promise<PermissionResponseLike>;
  requestPermissionsAsync: () => Promise<PermissionResponseLike>;
  /**
   * 'auto' is used for passive triggers (e.g. SpeakCheck autoStart after narration).
   * 'user' is used for explicit learner taps (e.g. tapping «بگو» or the setup checklist).
   */
  source?: PermissionSource;
  /** How long to wait on Android 16+ for the OS permission Activity to pause the host. */
  dialogOpenTimeoutMs?: number;
  /** Fallback settle window after returning from an OS dialog if the callback is dropped. */
  resumeSettleMs?: number;
};

export type EnsurePermissionResult = {
  granted: boolean;
  canAskAgain: boolean;
  /** True when the OS did not grant and cannot currently show a working dialog; offer Settings. */
  needsSettings: boolean;
};

export const MIC_SETTINGS_ACTION_FA = 'باز کردن تنظیمات';
export const MIC_SETTINGS_HINT_FA =
  'برای تمرین گفتاری، اجازهٔ میکروفن لازم است. روی «باز کردن تنظیمات» بزنید و میکروفن را روی «هنگام استفاده از برنامه» بگذارید.';
export const VOICE_SETTINGS_HINT_FA =
  'برای پاسخ گفتاری، اجازهٔ میکروفن لازم است. روی «باز کردن تنظیمات» بزنید و میکروفن را روی «هنگام استفاده از برنامه» بگذارید.';

const DEFAULT_DIALOG_OPEN_TIMEOUT_MS = 1400;
const DEFAULT_RESUME_SETTLE_MS = 700;
const ANDROID_16_API_LEVEL = 36;

type SlotState = {
  /** The OS previously rejected without opening a dialog (or timed out) in this foreground run. */
  confirmedBlocked: boolean;
  /** On Android 16 (react-native#53887), a permanently-blocked request never resolves and keeps
   *  PermissionsService.mCurrentPermissionListener occupied until the process restarts. */
  requestHung: boolean;
};

const slotStates = new Map<PermissionSlot, SlotState>();

function getSlotState(slot: PermissionSlot): SlotState {
  let state = slotStates.get(slot);
  if (!state) {
    state = { confirmedBlocked: false, requestHung: false };
    slotStates.set(slot, state);
  }
  return state;
}

function androidApiLevel(): number {
  if (Platform.OS !== 'android') return NaN;
  const raw = (Platform as { Version?: number | string }).Version;
  if (raw === undefined || raw === null || raw === '') return NaN;
  return typeof raw === 'number' ? raw : Number(raw);
}

/**
 * Android 16 (API 36, Pixel 10a) is affected by react-native#53887 where
 * requestPermissionsAsync() never resolves when already granted or permanently
 * blocked. Treat an unknown Android Platform.Version defensively as 36+.
 */
function isAndroid16OrUnknown(): boolean {
  const api = androidApiLevel();
  return !Number.isFinite(api) || api >= ANDROID_16_API_LEVEL;
}

function isInactiveState(state: AppStateStatus | string | undefined): boolean {
  return state === 'background' || state === 'inactive';
}

async function safeGetPermission(
  getter?: () => Promise<PermissionResponseLike>,
): Promise<PermissionResponseLike | undefined> {
  if (typeof getter !== 'function') return undefined;
  try {
    return await getter();
  } catch {
    return undefined;
  }
}

async function requestWithDialogGuard(
  options: EnsurePermissionOptions,
  state: SlotState,
  useHangTimeout: boolean,
): Promise<EnsurePermissionResult> {
  const dialogOpenTimeoutMs = options.dialogOpenTimeoutMs ?? DEFAULT_DIALOG_OPEN_TIMEOUT_MS;
  const resumeSettleMs = options.resumeSettleMs ?? DEFAULT_RESUME_SETTLE_MS;

  return new Promise<EnsurePermissionResult>((resolve, reject) => {
    let settled = false;
    let dialogOpened = false;
    let openTimer: ReturnType<typeof setTimeout> | null = null;
    let resumeTimer: ReturnType<typeof setTimeout> | null = null;
    let subscription: { remove?: () => void } | null = null;

    const cleanup = () => {
      if (openTimer) {
        clearTimeout(openTimer);
        openTimer = null;
      }
      if (resumeTimer) {
        clearTimeout(resumeTimer);
        resumeTimer = null;
      }
      try {
        subscription?.remove?.();
      } catch {
        // Ignore teardown errors from partial mocks.
      }
      subscription = null;
    };

    const done = (result: EnsurePermissionResult) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(result);
    };

    const fail = (error: unknown) => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(error);
    };

    const resolveFromRecheck = async (timedOutWithoutDialog: boolean) => {
      const recheck = await safeGetPermission(options.getPermissionsAsync);
      if (recheck?.granted) {
        state.confirmedBlocked = false;
        done({ granted: true, canAskAgain: true, needsSettings: false });
        return;
      }
      if (timedOutWithoutDialog) {
        state.confirmedBlocked = true;
        state.requestHung = true;
      } else if (recheck?.canAskAgain === false) {
        state.confirmedBlocked = true;
      }
      const canAskAgain = recheck ? recheck.canAskAgain !== false : false;
      done({
        granted: false,
        canAskAgain,
        needsSettings: !canAskAgain || timedOutWithoutDialog,
      });
    };

    if (typeof AppState?.addEventListener === 'function') {
      subscription = AppState.addEventListener('change', (nextState) => {
        if (settled) return;
        if (isInactiveState(nextState)) {
          // Android opened GrantPermissionsActivity (or the user switched away):
          // cancel the hang detector so the learner can take as long as needed.
          dialogOpened = true;
          if (openTimer) {
            clearTimeout(openTimer);
            openTimer = null;
          }
          if (resumeTimer) {
            clearTimeout(resumeTimer);
            resumeTimer = null;
          }
          return;
        }
        if (nextState === 'active' && dialogOpened && useHangTimeout && !resumeTimer) {
          // If Android 16 dropped the permission callback on resume, inspect the
          // real OS state shortly after the Activity becomes active again.
          resumeTimer = setTimeout(() => {
            resumeTimer = null;
            void resolveFromRecheck(false);
          }, resumeSettleMs);
        }
      });
    }

    if (useHangTimeout) {
      openTimer = setTimeout(() => {
        openTimer = null;
        if (!dialogOpened) {
          void resolveFromRecheck(true);
        }
      }, dialogOpenTimeoutMs);
    }

    Promise.resolve()
      .then(() => options.requestPermissionsAsync())
      .then((response) => {
        if (response?.granted) {
          state.confirmedBlocked = false;
          state.requestHung = false;
          done({ granted: true, canAskAgain: true, needsSettings: false });
          return;
        }
        const canAskAgain = response?.canAskAgain !== false;
        if (!canAskAgain) {
          state.confirmedBlocked = true;
        }
        done({
          granted: false,
          canAskAgain,
          needsSettings: !canAskAgain && Platform.OS !== 'web',
        });
      })
      .catch(fail);
  });
}

/**
 * Reliable get-first runtime permission helper for Android (API 24–36+), iOS, and Web.
 *
 * Why this exists:
 * 1. On Android 16 (Pixel 10a, react-native#53887), requestPermissionsAsync() hangs forever
 *    when the permission is already granted or permanently blocked. Reading
 *    getPermissionsAsync() first guarantees already-granted permissions NEVER call
 *    requestPermissionsAsync().
 * 2. On Android 11+ (including Xiaomi MIUI / HyperOS), expo-modules-core's
 *    PermissionsService computes `canAskAgain` via `shouldShowRequestPermissionRationale()`
 *    once `expo.modules.permissions.asked` contains the permission. That returns a FALSE
 *    `canAskAgain: false` when:
 *      - "Only this time" (one-time permission) expired,
 *      - the permission is set to "Ask every time",
 *      - the OEM auto-reset unused permissions, or
 *      - Android / Xiaomi Auto Backup restored SharedPreferences across a reinstall.
 *    Skipping requestPermissionsAsync() unconditionally on `canAskAgain === false` blocks
 *    the native system popup forever in those cases.
 *    - On Android < 36, we safely call requestPermissionsAsync() again (both auto and user
 *      triggers, avoiding repeated passive retries once confirmed permanently blocked).
 *    - On Android 36+, passive 'auto' triggers skip a potentially hanging request when
 *      `canAskAgain === false`, while explicit 'user' taps try requestPermissionsAsync()
 *      under an AppState-aware dialog guard so false-positives still show the native popup
 *      without ever hanging on a truly permanently-blocked device.
 */
export async function ensureRuntimePermission(
  options: EnsurePermissionOptions,
): Promise<EnsurePermissionResult> {
  const slot = options.slot ?? 'microphone';
  const source = options.source ?? 'user';
  const state = getSlotState(slot);

  const existing = typeof options.getPermissionsAsync === 'function'
    ? await options.getPermissionsAsync()
    : undefined;

  if (existing?.granted) {
    state.confirmedBlocked = false;
    return { granted: true, canAskAgain: true, needsSettings: false };
  }

  if (!existing || existing.canAskAgain !== false) {
    state.confirmedBlocked = false;
    if (state.requestHung && Platform.OS === 'android' && isAndroid16OrUnknown()) {
      return { granted: false, canAskAgain: false, needsSettings: true };
    }
    const requested = await options.requestPermissionsAsync();
    if (requested?.granted) {
      state.confirmedBlocked = false;
      state.requestHung = false;
      return { granted: true, canAskAgain: true, needsSettings: false };
    }
    const canAskAgain = requested?.canAskAgain !== false;
    if (!canAskAgain && Platform.OS !== 'web') {
      state.confirmedBlocked = true;
    }
    return {
      granted: false,
      canAskAgain,
      needsSettings: !canAskAgain && Platform.OS !== 'web',
    };
  }

  // existing.granted === false && existing.canAskAgain === false
  if (Platform.OS === 'web') {
    return { granted: false, canAskAgain: false, needsSettings: false };
  }
  if (Platform.OS !== 'android') {
    // On iOS, canAskAgain === false is authoritative: the OS will not re-show the prompt.
    return { granted: false, canAskAgain: false, needsSettings: true };
  }

  const android16 = isAndroid16OrUnknown();

  if (android16) {
    if (source === 'auto' || state.requestHung) {
      return { granted: false, canAskAgain: false, needsSettings: true };
    }
    return requestWithDialogGuard(options, state, true);
  }

  // Android 7–15 (API 24–35): does not hang on permanently blocked requests.
  if (state.confirmedBlocked && source === 'auto') {
    return { granted: false, canAskAgain: false, needsSettings: true };
  }
  return requestWithDialogGuard(options, state, false);
}

export function ensureMicPermission(
  options: Omit<EnsurePermissionOptions, 'slot'>,
): Promise<EnsurePermissionResult> {
  return ensureRuntimePermission({ ...options, slot: 'microphone' });
}

export async function openAppPermissionSettings(slot?: PermissionSlot): Promise<boolean> {
  if (slot) {
    getSlotState(slot).confirmedBlocked = false;
  } else {
    for (const entry of slotStates.values()) {
      entry.confirmedBlocked = false;
    }
  }
  if (Platform.OS === 'web' || typeof Linking?.openSettings !== 'function') {
    return false;
  }
  try {
    await Linking.openSettings();
    return true;
  } catch {
    return false;
  }
}

/**
 * Subscribe to AppState returning to 'active' so a blocked permission warning
 * clears automatically right after the learner enables the permission in Settings.
 */
export function watchPermissionGrantedOnResume(
  getPermissionsAsync: (() => Promise<PermissionResponseLike>) | undefined,
  onGranted: () => void,
  slot: PermissionSlot = 'microphone',
): () => void {
  if (
    Platform.OS === 'web'
    || typeof getPermissionsAsync !== 'function'
    || typeof AppState?.addEventListener !== 'function'
  ) {
    return () => undefined;
  }
  let active = true;
  const sub = AppState.addEventListener('change', (nextState) => {
    if (!active || nextState !== 'active') return;
    getSlotState(slot).confirmedBlocked = false;
    void safeGetPermission(getPermissionsAsync).then((result) => {
      if (active && result?.granted) {
        getSlotState(slot).confirmedBlocked = false;
        onGranted();
      }
    });
  });
  return () => {
    active = false;
    try {
      sub?.remove?.();
    } catch {
      // Ignore partial mock teardown.
    }
  };
}

/** Test-only reset for isolated unit test runs. */
export function resetMicPermissionSessionStateForTests(): void {
  slotStates.clear();
}
