import type { DailyDose, Medicine, NewMedicineInput } from '@/types';
import { SAMPLE_MEDICINES, SAMPLE_TODAY_DOSES } from '@/constants/sampleData';
import { Palette } from '@/constants/theme';

/**
 * Frontend-only medicine service stub.
 * Provides typed async-ready interfaces for future API/database integration.
 */
export const medicineService = {
  getMedicines(): Medicine[] {
    return SAMPLE_MEDICINES;
  },

  getTodayDoses(): DailyDose[] {
    return SAMPLE_TODAY_DOSES;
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
};
