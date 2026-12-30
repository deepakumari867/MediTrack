import { SAMPLE_MEDICINES, SAMPLE_TODAY_DOSES } from '@/constants/sampleData';
import { Palette } from '@/constants/theme';
import { supabase } from '@/lib/supabase';
import type { DailyDose, DoseStatus, Medicine, NewMedicineInput } from '@/types';

interface MedicineRow {
  id: string;
  name: string;
  generic_name: string | null;
  dosage: string;
  form: Medicine['form'];
  category: Medicine['category'];
  frequency_label: string;
  times: string[];
  time_slot: Medicine['timeSlot'];
  meal_instruction: Medicine['mealInstruction'];
  stock_remaining: number;
  refill_threshold: number;
  prescribed_by: string;
  instructions: string;
  start_date: string;
  status: Medicine['status'];
  today_dose_status: DoseStatus;
  accent_color: string;
}

interface DailyDoseRow {
  id: string;
  medicine_id: string;
  medicine_name: string;
  dosage: string;
  scheduled_time: string;
  time_slot: DailyDose['timeSlot'];
  meal_instruction: DailyDose['mealInstruction'];
  status: DoseStatus;
  taken_at: string | null;
  notes: string | null;
}

function mapMedicineRow(row: MedicineRow): Medicine {
  return {
    id: row.id,
    name: row.name,
    genericName: row.generic_name ?? undefined,
    dosage: row.dosage,
    form: row.form,
    category: row.category,
    frequencyLabel: row.frequency_label,
    times: row.times ?? [],
    timeSlot: row.time_slot,
    mealInstruction: row.meal_instruction,
    stockRemaining: row.stock_remaining,
    refillThreshold: row.refill_threshold,
    prescribedBy: row.prescribed_by,
    instructions: row.instructions,
    startDate: row.start_date,
    status: row.status,
    todayDoseStatus: row.today_dose_status,
    accentColor: row.accent_color || Palette.teal600,
  };
}

function mapDoseRow(row: DailyDoseRow): DailyDose {
  return {
    id: row.id,
    medicineId: row.medicine_id,
    medicineName: row.medicine_name,
    dosage: row.dosage,
    scheduledTime: row.scheduled_time,
    timeSlot: row.time_slot,
    mealInstruction: row.meal_instruction,
    status: row.status,
    takenAt: row.taken_at ?? undefined,
    notes: row.notes ?? undefined,
  };
}

function todayIsoDate(): string {
  return new Date().toISOString().split('T')[0];
}

export const medicineService = {
  getMedicines(): Medicine[] {
    return SAMPLE_MEDICINES;
  },

  getTodayDoses(): DailyDose[] {
    return SAMPLE_TODAY_DOSES;
  },

  async fetchMedicines(userId: string): Promise<Medicine[] | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('medicines')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .returns<MedicineRow[]>();

    if (error || !data) return null;
    return data.map(mapMedicineRow);
  },

  async fetchTodayDoses(userId: string): Promise<DailyDose[] | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('daily_doses')
      .select('*')
      .eq('user_id', userId)
      .eq('dose_date', todayIsoDate())
      .order('created_at', { ascending: true })
      .returns<DailyDoseRow[]>();

    if (error || !data) return null;
    return data.map(mapDoseRow);
  },

  createMedicine(input: NewMedicineInput): { medicine: Medicine; dose: DailyDose } {
    const id = `med_${Date.now()}`;
    const medicine: Medicine = {
      id,
      name: input.name.trim(),
      dosage: input.dosage.trim(),
      form: input.form,
      category: input.category,
      frequencyLabel: 'Once daily',
      times: [input.scheduledTime.trim()],
      timeSlot: input.timeSlot,
      mealInstruction: input.mealInstruction,
      stockRemaining: 30,
      refillThreshold: 7,
      prescribedBy: 'Added manually',
      instructions: input.instructions?.trim() || 'Follow your doctor or label directions.',
      startDate: 'Today',
      status: 'active',
      todayDoseStatus: 'upcoming',
      accentColor: Palette.teal600,
    };

    const dose: DailyDose = {
      id: `dose_${Date.now()}`,
      medicineId: id,
      medicineName: medicine.name,
      dosage: medicine.dosage,
      scheduledTime: input.scheduledTime.trim(),
      timeSlot: input.timeSlot,
      mealInstruction: input.mealInstruction,
      status: 'upcoming',
    };

    return { medicine, dose };
  },

  async saveNewMedicine(
    userId: string,
    input: NewMedicineInput
  ): Promise<{ medicine: Medicine; dose: DailyDose } | null> {
    if (!supabase) return null;

    const { data: medRow, error: medError } = await supabase
      .from('medicines')
      .insert({
        user_id: userId,
        name: input.name.trim(),
        dosage: input.dosage.trim(),
        form: input.form,
        category: input.category,
        frequency_label: 'Once daily',
        times: [input.scheduledTime.trim()],
        time_slot: input.timeSlot,
        meal_instruction: input.mealInstruction,
        stock_remaining: 30,
        refill_threshold: 7,
        prescribed_by: 'Added manually',
        instructions: input.instructions?.trim() || 'Follow your doctor or label directions.',
        start_date: 'Today',
        status: 'active',
        today_dose_status: 'upcoming',
        accent_color: Palette.teal600,
      })
      .select('*')
      .single<MedicineRow>();

    if (medError || !medRow) return null;

    const { data: doseRow } = await supabase
      .from('daily_doses')
      .insert({
        user_id: userId,
        medicine_id: medRow.id,
        medicine_name: medRow.name,
        dosage: medRow.dosage,
        scheduled_time: input.scheduledTime.trim(),
        time_slot: input.timeSlot,
        meal_instruction: input.mealInstruction,
        dose_date: todayIsoDate(),
        status: 'upcoming',
      })
      .select('*')
      .single<DailyDoseRow>();

    await supabase.from('reminders').insert({
      user_id: userId,
      medicine_id: medRow.id,
      medicine_name: medRow.name,
      dosage: medRow.dosage,
      time: input.scheduledTime.trim(),
      time_slot: input.timeSlot,
      repeat: 'Daily',
      meal_instruction: input.mealInstruction,
      enabled: true,
      sound_label: 'Calm Chime',
      snooze_minutes: 10,
      next_trigger_label: `Today, ${input.scheduledTime.trim()}`,
    });

    const medicine = mapMedicineRow(medRow);
    const dose: DailyDose = doseRow
      ? mapDoseRow(doseRow)
      : {
          id: `dose_${Date.now()}`,
          medicineId: medicine.id,
          medicineName: medicine.name,
          dosage: medicine.dosage,
          scheduledTime: input.scheduledTime.trim(),
          timeSlot: input.timeSlot,
          mealInstruction: input.mealInstruction,
          status: 'upcoming',
        };

    return { medicine, dose };
  },

  async updateDoseStatus(
    userId: string,
    doseId: string,
    medicineId: string | undefined,
    status: DoseStatus,
    takenAt?: string
  ): Promise<void> {
    if (!supabase) return;
    await supabase
      .from('daily_doses')
      .update({ status, taken_at: takenAt ?? null })
      .eq('id', doseId)
      .eq('user_id', userId);

    if (medicineId) {
      await supabase
        .from('medicines')
        .update({ today_dose_status: status })
        .eq('id', medicineId)
        .eq('user_id', userId);
    }
  },
};
