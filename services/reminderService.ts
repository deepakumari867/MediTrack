import { SAMPLE_REMINDERS } from '@/constants/sampleData';
import { supabase } from '@/lib/supabase';
import type { MedicineReminder } from '@/types';

interface ReminderRow {
  id: string;
  medicine_id: string;
  medicine_name: string;
  dosage: string;
  time: string;
  time_slot: MedicineReminder['timeSlot'];
  repeat: MedicineReminder['repeat'];
  meal_instruction: MedicineReminder['mealInstruction'];
  enabled: boolean;
  sound_label: string;
  snooze_minutes: number;
  next_trigger_label: string;
}

function mapReminderRow(row: ReminderRow): MedicineReminder {
  return {
    id: row.id,
    medicineId: row.medicine_id,
    medicineName: row.medicine_name,
    dosage: row.dosage,
    time: row.time,
    timeSlot: row.time_slot,
    repeat: row.repeat,
    mealInstruction: row.meal_instruction,
    enabled: row.enabled,
    soundLabel: row.sound_label,
    snoozeMinutes: row.snooze_minutes,
    nextTriggerLabel: row.next_trigger_label,
  };
}

export const reminderService = {
  getReminders(): MedicineReminder[] {
    return SAMPLE_REMINDERS;
  },

  async fetchReminders(userId: string): Promise<MedicineReminder[] | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('reminders')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .returns<ReminderRow[]>();

    if (error || !data) return null;
    return data.map(mapReminderRow);
  },

  async toggleReminder(
    userId: string,
    reminderId: string,
    enabled: boolean,
    nextTriggerLabel: string
  ): Promise<void> {
    if (!supabase) return;
    await supabase
      .from('reminders')
      .update({ enabled, next_trigger_label: nextTriggerLabel })
      .eq('id', reminderId)
      .eq('user_id', userId);
  },
};
