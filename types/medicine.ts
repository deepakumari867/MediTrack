export type DoseStatus = 'taken' | 'upcoming' | 'missed' | 'skipped';

export type MedicineCategory = 'prescription' | 'supplement' | 'vitamin' | 'pain_relief';

export type MealInstruction = 'before_meal' | 'with_meal' | 'after_meal' | 'anytime';

export type TimeSlot = 'morning' | 'afternoon' | 'evening' | 'night';

export type MedicineForm = 'tablet' | 'capsule' | 'syrup' | 'injection' | 'drops';

export interface Medicine {
  id: string;
  name: string;
  genericName?: string;
  dosage: string;
  form: MedicineForm;
  category: MedicineCategory;
  frequencyLabel: string;
  times: string[]; // e.g., ["08:00 AM", "08:00 PM"]
  timeSlot: TimeSlot;
  mealInstruction: MealInstruction;
  stockRemaining: number;
  refillThreshold: number;
  prescribedBy: string;
  instructions: string;
  startDate: string;
  status: 'active' | 'paused' | 'completed';
  todayDoseStatus: DoseStatus;
  accentColor: string;
}

export interface DailyDose {
  id: string;
  medicineId: string;
  medicineName: string;
  dosage: string;
  scheduledTime: string;
  timeSlot: TimeSlot;
  mealInstruction: MealInstruction;
  status: DoseStatus;
  takenAt?: string;
  notes?: string;
}

export interface NewMedicineInput {
  name: string;
  dosage: string;
  form: MedicineForm;
  category: MedicineCategory;
  timeSlot: TimeSlot;
  scheduledTime: string;
  mealInstruction: MealInstruction;
  instructions?: string;
}
