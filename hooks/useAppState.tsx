import React, { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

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
import { SAMPLE_PREFERENCES, SAMPLE_USER } from '@/constants/sampleData';
import { authService, healthService, medicineService, reminderService } from '@/services';
import { formatShortTime } from '@/utils';

interface AppStateContextValue {
  // Navigation / Auth state (frontend preview only)
  hasCompletedOnboarding: boolean;
  isAuthenticated: boolean;
  user: UserProfile;
  preferences: UserPreferences;

  // Domain preview data
  medicines: Medicine[];
  todayDoses: DailyDose[];
  reminders: MedicineReminder[];
  vitals: VitalRecord[];
  appointments: DoctorAppointment[];

  // Actions
  completeOnboarding: () => void;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  updateDoseStatus: (doseId: string, status: DoseStatus) => void;
  addMedicine: (input: NewMedicineInput) => void;
  toggleReminder: (reminderId: string) => void;
  logVital: (input: NewVitalInput) => void;
  updatePreference: <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<UserProfile>(SAMPLE_USER);
  const [preferences, setPreferences] = useState<UserPreferences>(SAMPLE_PREFERENCES);

  const [medicines, setMedicines] = useState<Medicine[]>(() => medicineService.getMedicines());
  const [todayDoses, setTodayDoses] = useState<DailyDose[]>(() => medicineService.getTodayDoses());
  const [reminders, setReminders] = useState<MedicineReminder[]>(() => reminderService.getReminders());
  const [vitals, setVitals] = useState<VitalRecord[]>(() => healthService.getVitals());
  const [appointments] = useState<DoctorAppointment[]>(() => healthService.getAppointments());

  const completeOnboarding = useCallback(() => {
    setHasCompletedOnboarding(true);
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const profile = await authService.login(payload);
    setUser(profile);
    setIsAuthenticated(true);
    setHasCompletedOnboarding(true);
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const profile = await authService.register(payload);
    setUser(profile);
    setIsAuthenticated(true);
    setHasCompletedOnboarding(true);
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setIsAuthenticated(false);
  }, []);

  const updateDoseStatus = useCallback(
    (doseId: string, status: DoseStatus) => {
      const timestamp = status === 'taken' ? formatShortTime() : undefined;
      const target = todayDoses.find((d) => d.id === doseId);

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
    },
    [todayDoses]
  );

  const addMedicine = useCallback((input: NewMedicineInput) => {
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
  }, []);

  const toggleReminder = useCallback((reminderId: string) => {
    setReminders((prev) =>
      prev.map((item) => {
        if (item.id !== reminderId) return item;
        const nextEnabled = !item.enabled;
        return {
          ...item,
          enabled: nextEnabled,
          nextTriggerLabel: nextEnabled ? `Scheduled, ${item.time}` : 'Paused',
        };
      })
    );
  }, []);

  const logVital = useCallback((input: NewVitalInput) => {
    const cleanValue = input.value.trim();
    if (!cleanValue) return;

    const parsedNumeric = parseFloat(cleanValue.split('/')[0] ?? cleanValue);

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

        return {
          ...vital,
          value: cleanValue,
          numericValue: nextNumeric,
          measuredAt: `Just now, ${formatShortTime()}`,
          trend,
          trendLabel: formattedDelta,
          history: [...vital.history.slice(1), nextNumeric],
        };
      })
    );
  }, []);

  const updatePreference = useCallback(
    <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => {
      setPreferences((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const value = useMemo<AppStateContextValue>(
    () => ({
      hasCompletedOnboarding,
      isAuthenticated,
      user,
      preferences,
      medicines,
      todayDoses,
      reminders,
      vitals,
      appointments,
      completeOnboarding,
      login,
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
      user,
      preferences,
      medicines,
      todayDoses,
      reminders,
      vitals,
      appointments,
      completeOnboarding,
      login,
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
