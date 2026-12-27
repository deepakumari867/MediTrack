import type { DailyDose, DoseStatus, Medicine, VitalStatus } from '@/types';

export interface DoseProgressSummary {
  taken: number;
  upcoming: number;
  missed: number;
  skipped: number;
  total: number;
  percentage: number;
}

export function calculateDoseProgress(doses: DailyDose[]): DoseProgressSummary {
  const total = doses.length;
  const taken = doses.filter((d) => d.status === 'taken').length;
  const upcoming = doses.filter((d) => d.status === 'upcoming').length;
  const missed = doses.filter((d) => d.status === 'missed').length;
  const skipped = doses.filter((d) => d.status === 'skipped').length;
  const percentage = total > 0 ? Math.round((taken / total) * 100) : 0;

  return { taken, upcoming, missed, skipped, total, percentage };
}

export function getDoseStatusMeta(status: DoseStatus): {
  label: string;
  variant: 'success' | 'warning' | 'danger' | 'neutral';
} {
  switch (status) {
    case 'taken':
      return { label: 'Taken', variant: 'success' };
    case 'upcoming':
      return { label: 'Upcoming', variant: 'warning' };
    case 'missed':
      return { label: 'Missed', variant: 'danger' };
    case 'skipped':
      return { label: 'Skipped', variant: 'neutral' };
  }
}

export function getVitalStatusMeta(status: VitalStatus): {
  label: string;
  variant: 'success' | 'warning' | 'info';
} {
  switch (status) {
    case 'normal':
      return { label: 'Normal', variant: 'success' };
    case 'elevated':
      return { label: 'Elevated', variant: 'warning' };
    case 'low':
      return { label: 'Low', variant: 'info' };
  }
}

export function getMedicineCategoryLabel(category: Medicine['category']): string {
  switch (category) {
    case 'prescription':
      return 'Prescription';
    case 'supplement':
      return 'Supplement';
    case 'vitamin':
      return 'Vitamin';
    case 'pain_relief':
      return 'Pain relief';
  }
}

export function getMedicineFormLabel(form: Medicine['form']): string {
  switch (form) {
    case 'tablet':
      return 'Tablet';
    case 'capsule':
      return 'Capsule';
    case 'syrup':
      return 'Syrup';
    case 'injection':
      return 'Injection';
    case 'drops':
      return 'Drops';
  }
}

export function isLowStock(medicine: Medicine): boolean {
  return medicine.stockRemaining <= medicine.refillThreshold;
}
