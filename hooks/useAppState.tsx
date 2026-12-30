import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { SAMPLE_PREFERENCES, SAMPLE_USER } from '@/constants/sampleData';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { authService, healthService, medicineService, reminderService } from '@/services';
import type {
  DailyDose,
  DoctorAppointment,
  DoseStatus,
  LoginPayload,
  Medicine,
  MedicineReminder,
  NewMedicineInput,
  NewVitalInput,
  RegisterPayload,
  UserPreferences,
  UserProfile,
  VitalRecord,
} from '@/types';
import { formatShortTime } from '@/utils';

interface AppStateContextValue {
  // Backend & auth status
  isSupabaseReady: boolean;
  hasCompletedOnboarding: boolean;
  isAuthenticated: boolean;
  userId: string | null;
  user: UserProfile;
  preferences: UserPreferences;

  // Domain data
  medicines: Medicine[];
  todayDoses: DailyDose[];
  reminders: MedicineReminder[];
  vitals: VitalRecord[];
  appointments: DoctorAppointment[];

  // Actions
  completeOnboarding: () => void;
  login: (payload: LoginPayload) => Promise<void>;
  loginWithGoogle: () => Promise<boolean>;
  register: (payload: RegisterPayload) => Promise<{ needsEmailConfirmation: boolean }>;
  logout: () => Promise<void>;
  updateDoseStatus: (doseId: string, status: DoseStatus) => void;
  addMedicine: (input: NewMedicineInput) => void;
  toggleReminder: (reminderId: string) => void;
  logVital: (input: NewVitalInput) => void;
  updatePreference: <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

function buildProfileFromSessionUser(sessionUser: {
  id: string;
  email?: string | null;
  created_at?: string;
  user_metadata?: Record<string, unknown>;
}): UserProfile {
  const email = sessionUser.email?.trim() ?? '';
  const metaFullName =
    (typeof sessionUser.user_metadata?.full_name === 'string' &&
      sessionUser.user_metadata.full_name.trim()) ||
    (typeof sessionUser.user_metadata?.name === 'string' &&
      sessionUser.user_metadata.name.trim()) ||
    '';

  const fallbackFromEmail = email
    ? email
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .split(' ')
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ')
    : 'MediTrack User';

  const fullName = metaFullName || fallbackFromEmail;
  const firstName = fullName.split(' ')[0] || 'User';

  const createdDate = sessionUser.created_at ? new Date(sessionUser.created_at) : null;
  const memberSince =
    createdDate && !Number.isNaN(createdDate.getTime())
      ? createdDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      : 'Today';

  return {
    id: sessionUser.id,
    fullName,
    firstName,
    email,
    phone: '',
    dateOfBirth: 'Not set',
    bloodGroup: 'O+',
    allergies: [],
    primaryPhysician: 'Not set',
    emergencyContact: {
      name: 'Not set',
      relation: '',
      phone: '',
    },
    memberSince,
  };
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile>(SAMPLE_USER);
  const [preferences, setPreferences] = useState<UserPreferences>(SAMPLE_PREFERENCES);

  const [medicines, setMedicines] = useState<Medicine[]>(() => medicineService.getMedicines());
  const [todayDoses, setTodayDoses] = useState<DailyDose[]>(() => medicineService.getTodayDoses());
  const [reminders, setReminders] = useState<MedicineReminder[]>(() =>
    reminderService.getReminders()
  );
  const [vitals, setVitals] = useState<VitalRecord[]>(() => healthService.getVitals());
  const [appointments, setAppointments] = useState<DoctorAppointment[]>(() =>
    healthService.getAppointments()
  );

  const syncUserDataFromSupabase = useCallback(async (uid: string) => {
    const [profileRes, meds, doses, rems, vits, apts] = await Promise.all([
      authService.fetchProfile(uid),
      medicineService.fetchMedicines(uid),
      medicineService.fetchTodayDoses(uid),
      reminderService.fetchReminders(uid),
      healthService.fetchVitals(uid),
      healthService.fetchAppointments(uid),
    ]);

    if (profileRes) {
      setUser(profileRes.profile);
      setPreferences(profileRes.preferences);
    }
    if (meds) setMedicines(meds);
    if (doses) setTodayDoses(doses);
    if (rems) setReminders(rems);
    if (vits && vits.length > 0) setVitals(vits);
    if (apts && apts.length > 0) setAppointments(apts);
  }, []);

  // Restore persisted Supabase session & listen for auth changes
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      const sessionUser = data.session?.user;
      if (sessionUser) {
        setUserId(sessionUser.id);
        setUser(buildProfileFromSessionUser(sessionUser));
        setIsAuthenticated(true);
        setHasCompletedOnboarding(true);
        void syncUserDataFromSupabase(sessionUser.id);
      }
    });

    const { data: subscriptionData } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      const sessionUser = session?.user;
      if (sessionUser) {
        setUserId(sessionUser.id);
        setUser(buildProfileFromSessionUser(sessionUser));
        setIsAuthenticated(true);
        setHasCompletedOnboarding(true);
        void syncUserDataFromSupabase(sessionUser.id);
      } else {
        setUserId(null);
        setUser(SAMPLE_USER);
        setIsAuthenticated(false);
      }
    });

    return () => {
      mounted = false;
      subscriptionData.subscription.unsubscribe();
    };
  }, [syncUserDataFromSupabase]);

  const completeOnboarding = useCallback(() => {
    setHasCompletedOnboarding(true);
  }, []);

  const login = useCallback(
    async (payload: LoginPayload) => {
      const result = await authService.login(payload);
      setUser(result.profile);
      setPreferences(result.preferences);
      setUserId(result.userId);
      setIsAuthenticated(true);
      setHasCompletedOnboarding(true);

      if (result.userId) {
        await syncUserDataFromSupabase(result.userId);
      }
    },
    [syncUserDataFromSupabase]
  );

  const loginWithGoogle = useCallback(async (): Promise<boolean> => {
    const result = await authService.signInWithGoogle();
    if (!result) return false;

    setUser(result.profile);
    setPreferences(result.preferences);
    setUserId(result.userId);
    setIsAuthenticated(true);
    setHasCompletedOnboarding(true);

    if (result.userId) {
      void syncUserDataFromSupabase(result.userId);
    }
    return true;
  }, [syncUserDataFromSupabase]);

  const register = useCallback(async (payload: RegisterPayload) => {
    const result = await authService.register(payload);
    setUser(result.profile);
    setPreferences(result.preferences);
    setUserId(result.userId);

    if (!result.needsEmailConfirmation) {
      setIsAuthenticated(true);
      setHasCompletedOnboarding(true);
    }

    return { needsEmailConfirmation: result.needsEmailConfirmation };
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUserId(null);
    setUser(SAMPLE_USER);
    setIsAuthenticated(false);
  }, []);

  const updateDoseStatus = useCallback(
    (doseId: string, status: DoseStatus) => {
      const timestamp = status === 'taken' ? formatShortTime() : undefined;
      const target = todayDoses.find((d) => d.id === doseId);

      // Optimistic local update
      setTodayDoses((prev) =>
        prev.map((dose) =>
          dose.id === doseId ? { ...dose, status, takenAt: timestamp } : dose
        )
      );

      if (target) {
        setMedicines((prevMeds) =>
          prevMeds.map((med) =>
            med.id === target.medicineId ? { ...med, todayDoseStatus: status } : med
          )
        );
      }

      // Sync to Supabase when signed in
      if (userId && target) {
        void medicineService.updateDoseStatus(userId, doseId, target.medicineId, status, timestamp);
      }
    },
    [todayDoses, userId]
  );

  const addMedicine = useCallback(
    (input: NewMedicineInput) => {
      if (userId && isSupabaseConfigured) {
        void medicineService.saveNewMedicine(userId, input).then(async (saved) => {
          if (saved) {
            setMedicines((prev) => [saved.medicine, ...prev]);
            setTodayDoses((prev) => [...prev, saved.dose]);
            const latestRems = await reminderService.fetchReminders(userId);
            if (latestRems) setReminders(latestRems);
          }
        });
        return;
      }

      const { medicine, dose } = medicineService.createMedicine(input);
      setMedicines((prev) => [medicine, ...prev]);
      setTodayDoses((prev) => [...prev, dose]);
      setReminders((prev) => [
        {
          id: `rem_${Date.now()}`,
          medicineId: medicine.id,
          medicineName: medicine.name,
          dosage: medicine.dosage,
          time: input.scheduledTime.trim(),
          timeSlot: input.timeSlot,
          repeat: 'Daily',
          mealInstruction: input.mealInstruction,
          enabled: true,
          soundLabel: 'Calm Chime',
          snoozeMinutes: 10,
          nextTriggerLabel: `Today, ${input.scheduledTime.trim()}`,
        },
        ...prev,
      ]);
    },
    [userId]
  );

  const toggleReminder = useCallback(
    (reminderId: string) => {
      const target = reminders.find((r) => r.id === reminderId);
      const nextEnabled = target ? !target.enabled : true;
      const nextTriggerLabel = target
        ? nextEnabled
          ? `Scheduled, ${target.time}`
          : 'Paused'
        : 'Paused';

      setReminders((prev) =>
        prev.map((item) =>
          item.id === reminderId
            ? { ...item, enabled: nextEnabled, nextTriggerLabel }
            : item
        )
      );

      if (userId && target) {
        void reminderService.toggleReminder(userId, reminderId, nextEnabled, nextTriggerLabel);
      }
    },
    [reminders, userId]
  );

  const logVital = useCallback(
    (input: NewVitalInput) => {
      const cleanValue = input.value.trim();
      if (!cleanValue) return;

      const parsedNumeric = parseFloat(cleanValue.split('/')[0] ?? cleanValue);
      let updatedVital: VitalRecord | null = null;

      setVitals((prev) =>
        prev.map((vital) => {
          if (vital.type !== input.type) return vital;
          const nextNumeric = Number.isFinite(parsedNumeric) ? parsedNumeric : vital.numericValue;
          const delta = nextNumeric - vital.numericValue;
          const trend: VitalRecord['trend'] = delta > 0 ? 'up' : delta < 0 ? 'down' : 'stable';
          const formattedDelta =
            delta === 0
              ? 'Steady'
              : `${delta > 0 ? '+' : ''}${Number.isInteger(delta) ? delta : delta.toFixed(1)} ${vital.unit}`;

          updatedVital = {
            ...vital,
            value: cleanValue,
            numericValue: nextNumeric,
            measuredAt: `Just now, ${formatShortTime()}`,
            trend,
            trendLabel: formattedDelta,
            history: [...vital.history.slice(1), nextNumeric],
          };
          return updatedVital;
        })
      );

      if (userId && updatedVital) {
        void healthService.upsertVital(userId, updatedVital);
      }
    },
    [userId]
  );

  const updatePreference = useCallback(
    <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => {
      setPreferences((prev) => {
        const next = { ...prev, [key]: value };
        if (userId) {
          void authService.updatePreferences(userId, next);
        }
        return next;
      });
    },
    [userId]
  );

  const value = useMemo<AppStateContextValue>(
    () => ({
      isSupabaseReady: isSupabaseConfigured,
      hasCompletedOnboarding,
      isAuthenticated,
      userId,
      user,
      preferences,
      medicines,
      todayDoses,
      reminders,
      vitals,
      appointments,
      completeOnboarding,
      login,
      loginWithGoogle,
      register,
      logout,
      updateDoseStatus,
      addMedicine,
      toggleReminder,
      logVital,
      updatePreference,
    }),
    [
      hasCompletedOnboarding,
      isAuthenticated,
      userId,
      user,
      preferences,
      medicines,
      todayDoses,
      reminders,
      vitals,
      appointments,
      completeOnboarding,
      login,
      loginWithGoogle,
      register,
      logout,
      updateDoseStatus,
      addMedicine,
      toggleReminder,
      logVital,
      updatePreference,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateContextValue {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider.');
  }
  return context;
}
