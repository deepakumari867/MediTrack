import type { MedicineReminder } from '@/types';
import { SAMPLE_REMINDERS } from '@/constants/sampleData';

/**
 * Frontend-only reminder service stub.
 * Future: connect with `expo-notifications` local scheduling and backend sync.
 */
export const reminderService = {
  getReminders(): MedicineReminder[] {
    return SAMPLE_REMINDERS;
  },
};
