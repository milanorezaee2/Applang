import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { ExpoSpeechRecognitionModule } from 'expo-speech-recognition';
import { Bell, Check, CheckCircle2, Mic2, Settings2, ShieldCheck, X } from 'lucide-react-native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, AppState, Modal, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { LocalizedText as Text } from '@/components/LocalizedText';
import {
  ensureMicPermission,
  ensureRuntimePermission,
  openAppPermissionSettings,
} from '@/lib/micPermission';

export const PERMISSIONS_SETUP_STORAGE_KEY = 'milo_permissions_setup_v1';

type ItemStatus = {
  granted: boolean;
  needsSettings: boolean;
};

async function readMicStatus(): Promise<boolean> {
  try {
    if (typeof ExpoSpeechRecognitionModule?.getPermissionsAsync !== 'function') return false;
    const response = await ExpoSpeechRecognitionModule.getPermissionsAsync();
    return Boolean(response?.granted);
  } catch {
    return false;
  }
}

async function readNotificationStatus(): Promise<boolean> {
  try {
    if (typeof Notifications?.getPermissionsAsync !== 'function') return false;
    const response = await Notifications.getPermissionsAsync();
    return Boolean(response?.granted);
  } catch {
    return false;
  }
}

/**
 * First-launch permission checklist for native learner builds.
 *
 * Stays completely hidden whenever Microphone access is already granted (or once
 * dismissed/completed). Otherwise lets the learner tick the permissions they want
 * and activate them in sequence through the OS confirmation dialogs, with a direct
 * one-tap Settings shortcut when Android/iOS has permanently suppressed a dialog.
 */
export function PermissionsSetupPrompt({ delayMs = 950 }: { delayMs?: number }) {
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [micChecked, setMicChecked] = useState(true);
  const [notifChecked, setNotifChecked] = useState(false);
  const [mic, setMic] = useState<ItemStatus>({ granted: false, needsSettings: false });
  const [notif, setNotif] = useState<ItemStatus>({ granted: false, needsSettings: false });
  const [notice, setNotice] = useState('');
  const mountedRef = useRef(true);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, []);

  const persistChoice = useCallback(async (value: 'completed' | 'dismissed') => {
    try {
      await AsyncStorage.setItem(PERMISSIONS_SETUP_STORAGE_KEY, value);
    } catch {
      // Storage failure should never block entering the app.
    }
  }, []);

  const refreshStatuses = useCallback(async () => {
    const [micGranted, notifGranted] = await Promise.all([
      readMicStatus(),
      readNotificationStatus(),
    ]);
    if (!mountedRef.current) return { micGranted, notifGranted };
    setMic((prev) => ({
      granted: micGranted,
      needsSettings: micGranted ? false : prev.needsSettings,
    }));
    setNotif((prev) => ({
      granted: notifGranted,
      needsSettings: notifGranted ? false : prev.needsSettings,
    }));
    if (micGranted) {
      setNotice((prev) => (prev.includes('میکروفن') ? '' : prev));
    }
    return { micGranted, notifGranted };
  }, []);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    let cancelled = false;
    const timer = setTimeout(() => {
      void (async () => {
        try {
          const saved = await AsyncStorage.getItem(PERMISSIONS_SETUP_STORAGE_KEY);
          if (cancelled || saved) return;
        } catch {
          // Proceed to inspect real OS permission if storage read fails.
        }
        const [micGranted, notifGranted] = await Promise.all([
          readMicStatus(),
          readNotificationStatus(),
        ]);
        if (cancelled || !mountedRef.current) return;
        // Already granted: never interrupt the learner on launch.
        if (micGranted) return;
        setMic({ granted: false, needsSettings: false });
        setNotif({ granted: notifGranted, needsSettings: false });
        setVisible(true);
      })();
    }, delayMs);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [delayMs]);

  useEffect(() => {
    if (!visible || Platform.OS === 'web' || typeof AppState?.addEventListener !== 'function') return;
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return;
      void refreshStatuses().then(({ micGranted, notifGranted }) => {
        if (!mountedRef.current) return;
        const notifDone = !notifChecked || notifGranted;
        if (micGranted && notifDone) {
          setNotice('دسترسی‌ها با موفقیت فعال شدند.');
          void persistChoice('completed');
        }
      });
    });
    return () => {
      try {
        sub?.remove?.();
      } catch {
        // Ignore teardown failures in test mocks.
      }
    };
  }, [visible, notifChecked, refreshStatuses, persistChoice]);

  const dismiss = useCallback(() => {
    if (busy) return;
    setVisible(false);
    void persistChoice(mic.granted ? 'completed' : 'dismissed');
  }, [busy, mic.granted, persistChoice]);

  const activateSelected = useCallback(async () => {
    if (busy) return;
    const askMic = micChecked && !mic.granted;
    const askNotif = notifChecked && !notif.granted;
    if (!askMic && !askNotif) {
      setVisible(false);
      void persistChoice(mic.granted ? 'completed' : 'dismissed');
      return;
    }

    setBusy(true);
    setNotice('');
    let nextMicGranted = mic.granted;
    let nextMicBlocked = mic.needsSettings;
    let nextNotifGranted = notif.granted;
    let nextNotifBlocked = notif.needsSettings;

    try {
      // Request sequentially: Android ignores overlapping permission dialogs.
      if (askMic && typeof ExpoSpeechRecognitionModule?.requestPermissionsAsync === 'function') {
        const res = await ensureMicPermission({
          getPermissionsAsync:
            typeof ExpoSpeechRecognitionModule.getPermissionsAsync === 'function'
              ? () => ExpoSpeechRecognitionModule.getPermissionsAsync()
              : undefined,
          requestPermissionsAsync: () => ExpoSpeechRecognitionModule.requestPermissionsAsync(),
          source: 'user',
        });
        nextMicGranted = res.granted;
        nextMicBlocked = !res.granted && res.needsSettings;
        if (mountedRef.current) {
          setMic({ granted: nextMicGranted, needsSettings: nextMicBlocked });
        }
      }

      if (askNotif && typeof Notifications?.requestPermissionsAsync === 'function') {
        const res = await ensureRuntimePermission({
          slot: 'notifications',
          getPermissionsAsync:
            typeof Notifications.getPermissionsAsync === 'function'
              ? () => Notifications.getPermissionsAsync()
              : undefined,
          requestPermissionsAsync: () => Notifications.requestPermissionsAsync(),
          source: 'user',
        });
        nextNotifGranted = res.granted;
        nextNotifBlocked = !res.granted && res.needsSettings;
        if (mountedRef.current) {
          setNotif({ granted: nextNotifGranted, needsSettings: nextNotifBlocked });
        }
      }

      if (!mountedRef.current) return;

      const micOk = !micChecked || nextMicGranted;
      const notifOk = !notifChecked || nextNotifGranted;

      if (micOk && notifOk) {
        void persistChoice('completed');
        setNotice('دسترسی‌ها با موفقیت فعال شدند.');
        closeTimerRef.current = setTimeout(() => {
          closeTimerRef.current = null;
          if (mountedRef.current) setVisible(false);
        }, 550);
      } else if ((micChecked && nextMicBlocked) || (notifChecked && nextNotifBlocked)) {
        setNotice(
          'سیستم‌عامل اجازهٔ نمایش پنجرهٔ خودکار را مسدود کرده است. روی «باز کردن تنظیمات گوشی» بزنید و دسترسی میکروفن را روی «هنگام استفاده از برنامه» بگذارید.',
        );
      } else {
        setNotice(
          'دسترسی تأیید نشد. می‌توانید دوباره روی «فعال‌سازی» بزنید یا بعداً در طول درس فعالش کنید.',
        );
      }
    } catch {
      if (mountedRef.current) {
        setNotice('درخواست دسترسی کامل نشد. دوباره تلاش کنید یا از تنظیمات گوشی فعالش کنید.');
      }
    } finally {
      if (mountedRef.current) setBusy(false);
    }
  }, [busy, micChecked, notifChecked, mic.granted, mic.needsSettings, notif.granted, notif.needsSettings, persistChoice]);

  if (!visible) return null;

  const needMic = micChecked && !mic.granted;
  const needNotif = notifChecked && !notif.granted;
  const pendingCount = (needMic ? 1 : 0) + (needNotif ? 1 : 0);
  const anyBlocked = (micChecked && mic.needsSettings && !mic.granted)
    || (notifChecked && notif.needsSettings && !notif.granted);
  const allReady = mic.granted && (!notifChecked || notif.granted);

  const primaryLabel = allReady
    ? 'شروع یادگیری'
    : pendingCount === 0
      ? 'ادامه بدون فعال‌سازی'
      : needMic && needNotif
        ? 'فعال‌سازی موارد انتخاب‌شده'
        : needMic
          ? 'فعال‌سازی میکروفن'
          : 'فعال‌سازی اعلان‌ها';

  return (
    <Modal transparent animationType="fade" visible onRequestClose={dismiss} statusBarTranslucent>
      <View style={s.backdrop}>
        <View style={s.sheet}>
          <View style={s.topRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="بستن"
              disabled={busy}
              onPress={dismiss}
              hitSlop={10}
              style={s.closeButton}
            >
              <X size={16} color="#475569" />
            </Pressable>
            <View style={s.iconWrap}>
              <ShieldCheck size={27} color="#15803D" />
            </View>
          </View>

          <Text style={s.title}>آماده‌سازی دسترسی‌های برنامه</Text>
          <Text style={s.subtitle}>
            موارد دلخواه را تیک بزنید و دکمهٔ فعال‌سازی را لمس کنید تا پنجرهٔ تأیید گوشی به‌طور خودکار باز شود.
          </Text>

          <ScrollView
            style={s.body}
            contentContainerStyle={s.bodyContent}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            <Pressable
              accessibilityRole="checkbox"
              accessibilityLabel="دسترسی میکروفن"
              accessibilityState={{ checked: mic.granted || micChecked, disabled: mic.granted || busy }}
              disabled={mic.granted || busy}
              onPress={() => setMicChecked((value) => !value)}
              style={[
                s.row,
                mic.granted ? s.rowGranted : micChecked ? s.rowSelected : null,
              ]}
            >
              <View style={[s.checkbox, (mic.granted || micChecked) && s.checkboxActive, mic.granted && s.checkboxDone]}>
                {mic.granted ? (
                  <CheckCircle2 size={18} color="#FFFFFF" />
                ) : micChecked ? (
                  <Check size={15} color="#FFFFFF" strokeWidth={3} />
                ) : null}
              </View>
              <View style={s.rowCopy}>
                <View style={s.rowTitleLine}>
                  <Mic2 size={16} color={mic.granted ? '#15803D' : '#1D4ED8'} />
                  <Text style={s.rowTitle}>میکروفن</Text>
                  <View style={[s.badge, mic.granted ? s.badgeDone : s.badgeRequired]}>
                    <Text keepColor style={[s.badgeText, mic.granted ? s.badgeTextDone : s.badgeTextRequired]}>
                      {mic.granted ? 'فعال شد' : 'ضروری'}
                    </Text>
                  </View>
                </View>
                <Text style={s.rowDesc}>
                  برای تمرین گفتاری، سایه‌خوانی و آزمون تلفظ. در پنجرهٔ گوشی گزینهٔ «هنگام استفاده از برنامه» را انتخاب کنید.
                </Text>
                {mic.needsSettings && !mic.granted ? (
                  <Text keepColor style={s.rowBlocked}>نیاز به فعال‌سازی از تنظیمات گوشی</Text>
                ) : null}
              </View>
            </Pressable>

            <Pressable
              accessibilityRole="checkbox"
              accessibilityLabel="دسترسی اعلان‌های یادآور مطالعه"
              accessibilityState={{ checked: notif.granted || notifChecked, disabled: notif.granted || busy }}
              disabled={notif.granted || busy}
              onPress={() => setNotifChecked((value) => !value)}
              style={[
                s.row,
                notif.granted ? s.rowGranted : notifChecked ? s.rowSelected : null,
              ]}
            >
              <View style={[s.checkbox, (notif.granted || notifChecked) && s.checkboxActive, notif.granted && s.checkboxDone]}>
                {notif.granted ? (
                  <CheckCircle2 size={18} color="#FFFFFF" />
                ) : notifChecked ? (
                  <Check size={15} color="#FFFFFF" strokeWidth={3} />
                ) : null}
              </View>
              <View style={s.rowCopy}>
                <View style={s.rowTitleLine}>
                  <Bell size={16} color={notif.granted ? '#15803D' : '#475569'} />
                  <Text style={s.rowTitle}>اعلان‌های یادآور مطالعه</Text>
                  <View style={[s.badge, notif.granted ? s.badgeDone : s.badgeOptional]}>
                    <Text keepColor style={[s.badgeText, notif.granted ? s.badgeTextDone : s.badgeTextOptional]}>
                      {notif.granted ? 'فعال است' : 'اختیاری'}
                    </Text>
                  </View>
                </View>
                <Text style={s.rowDesc}>
                  برای دریافت یادآور محلی روزانهٔ مطالعه در صورت روشن کردن آن از تنظیمات برنامه.
                </Text>
                {notif.needsSettings && !notif.granted ? (
                  <Text keepColor style={s.rowBlocked}>نیاز به فعال‌سازی از تنظیمات گوشی</Text>
                ) : null}
              </View>
            </Pressable>
          </ScrollView>

          {!!notice && (
            <Text
              accessibilityRole="alert"
              keepColor
              style={[s.notice, allReady ? s.noticeOk : anyBlocked ? s.noticeWarn : s.noticeError]}
            >
              {notice}
            </Text>
          )}

          <View style={s.actions}>
            {anyBlocked && !allReady ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="باز کردن تنظیمات گوشی"
                disabled={busy}
                onPress={() => { void openAppPermissionSettings(); }}
                style={({ pressed }) => [s.primary, s.settingsPrimary, pressed && s.pressed]}
              >
                <Settings2 size={18} color="#FFFFFF" />
                <Text keepColor style={s.primaryText}>باز کردن تنظیمات گوشی</Text>
              </Pressable>
            ) : (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={primaryLabel}
                disabled={busy}
                onPress={() => { void activateSelected(); }}
                style={({ pressed }) => [
                  s.primary,
                  allReady ? s.primaryDone : null,
                  busy && s.disabled,
                  pressed && s.pressed,
                ]}
              >
                {busy ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : allReady ? (
                  <CheckCircle2 size={18} color="#FFFFFF" />
                ) : (
                  <ShieldCheck size={18} color="#FFFFFF" />
                )}
                <Text keepColor style={s.primaryText}>{primaryLabel}</Text>
              </Pressable>
            )}

            {!allReady ? (
              <View style={s.secondaryRow}>
                {anyBlocked ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="تلاش دوباره"
                    disabled={busy}
                    onPress={() => { void activateSelected(); }}
                    style={({ pressed }) => [s.secondary, pressed && s.pressed]}
                  >
                    <Text keepColor style={s.secondaryText}>تلاش دوباره</Text>
                  </Pressable>
                ) : null}
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="بعداً"
                  disabled={busy}
                  onPress={dismiss}
                  style={({ pressed }) => [s.secondary, pressed && s.pressed]}
                >
                  <Text keepColor style={s.secondaryText}>بعداً</Text>
                </Pressable>
              </View>
            ) : null}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.52)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  sheet: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '86%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 22,
    gap: 10,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 14,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'Beiruti-Bold',
    fontSize: 20,
    lineHeight: 28,
    color: '#0F172A',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  subtitle: {
    fontFamily: 'Beiruti',
    fontSize: 13.5,
    lineHeight: 21,
    color: '#475569',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  body: {
    flexGrow: 0,
    flexShrink: 1,
    marginTop: 4,
  },
  bodyContent: {
    gap: 10,
  },
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    gap: 12,
    padding: 13,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
  },
  rowSelected: {
    borderColor: '#2563EB',
    backgroundColor: '#EFF6FF',
  },
  rowGranted: {
    borderColor: '#86EFAC',
    backgroundColor: '#F0FDF4',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#94A3B8',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
    flexShrink: 0,
  },
  checkboxActive: {
    borderColor: '#2563EB',
    backgroundColor: '#2563EB',
  },
  checkboxDone: {
    borderColor: '#15803D',
    backgroundColor: '#15803D',
  },
  rowCopy: {
    flex: 1,
    gap: 4,
  },
  rowTitleLine: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  rowTitle: {
    fontFamily: 'Beiruti-Bold',
    fontSize: 15,
    lineHeight: 22,
    color: '#0F172A',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  badgeRequired: {
    backgroundColor: '#DBEAFE',
  },
  badgeOptional: {
    backgroundColor: '#E2E8F0',
  },
  badgeDone: {
    backgroundColor: '#DCFCE7',
  },
  badgeText: {
    fontFamily: 'Beiruti-Bold',
    fontSize: 11,
    lineHeight: 16,
  },
  badgeTextRequired: {
    color: '#1D4ED8',
  },
  badgeTextOptional: {
    color: '#475569',
  },
  badgeTextDone: {
    color: '#15803D',
  },
  rowDesc: {
    fontFamily: 'Beiruti',
    fontSize: 12.5,
    lineHeight: 19,
    color: '#475569',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  rowBlocked: {
    fontFamily: 'Beiruti-Bold',
    fontSize: 12,
    lineHeight: 18,
    color: '#B45309',
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 2,
  },
  notice: {
    fontFamily: 'Beiruti-Bold',
    fontSize: 12.5,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
    overflow: 'hidden',
  },
  noticeOk: {
    color: '#15803D',
    backgroundColor: '#DCFCE7',
  },
  noticeWarn: {
    color: '#92400E',
    backgroundColor: '#FEF3C7',
  },
  noticeError: {
    color: '#B91C1C',
    backgroundColor: '#FEE2E2',
  },
  actions: {
    marginTop: 4,
    gap: 8,
  },
  primary: {
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: '#2563EB',
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  primaryDone: {
    backgroundColor: '#15803D',
  },
  settingsPrimary: {
    backgroundColor: '#0F172A',
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontFamily: 'Beiruti-Bold',
  },
  secondaryRow: {
    flexDirection: 'row-reverse',
    gap: 8,
  },
  secondary: {
    flex: 1,
    minHeight: 42,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  secondaryText: {
    color: '#334155',
    fontSize: 13.5,
    fontFamily: 'Beiruti-Bold',
  },
  disabled: {
    opacity: 0.65,
  },
  pressed: {
    opacity: 0.85,
  },
});
