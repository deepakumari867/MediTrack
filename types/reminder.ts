import type { MealInstruction, TimeSlot } from './medicine';

export type ReminderRepeat = 'Daily' | 'Weekdays' | 'Mon, Wed, Fri' | 'Weekly';

export interface MedicineReminder {
  id: string;
  medicineId: string;
  medicineName: string;
  dosage: string;
  time: string;
  timeSlot: TimeSlot;
  repeat: ReminderRepeat;
  mealInstruction: MealInstruction;
  enabled: boolean;
  soundLabel: string;
  snoozeMinutes: number;
  nextTriggerLabel: string;
}
