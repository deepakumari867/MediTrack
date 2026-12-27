export type VitalType = 'blood_pressure' | 'heart_rate' | 'blood_glucose' | 'weight';

export type VitalStatus = 'normal' | 'elevated' | 'low';

export interface VitalRecord {
  id: string;
  type: VitalType;
  label: string;
  value: string;
  unit: string;
  numericValue: number;
  status: VitalStatus;
  measuredAt: string;
  trend: 'up' | 'down' | 'stable';
  trendLabel: string;
  normalRange: string;
  history: number[]; // Recent readings for compact visual trend bars
}

export interface DoctorAppointment {
  id: string;
  doctorName: string;
  specialty: string;
  clinic: string;
  dateLabel: string;
  timeLabel: string;
  type: 'in_person' | 'video';
  status: 'confirmed' | 'pending' | 'completed';
  notes?: string;
}

export interface NewVitalInput {
  type: VitalType;
  value: string;
}
