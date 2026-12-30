import { SAMPLE_APPOINTMENTS, SAMPLE_VITALS } from '@/constants/sampleData';
import { supabase } from '@/lib/supabase';
import type { DoctorAppointment, VitalRecord } from '@/types';

interface VitalRow {
  id: string;
  type: VitalRecord['type'];
  label: string;
  value: string;
  unit: string;
  numeric_value: number;
  status: VitalRecord['status'];
  measured_at: string;
  trend: VitalRecord['trend'];
  trend_label: string;
  normal_range: string;
  history: number[];
}

interface AppointmentRow {
  id: string;
  doctor_name: string;
  specialty: string;
  clinic: string;
  date_label: string;
  time_label: string;
  type: DoctorAppointment['type'];
  status: DoctorAppointment['status'];
  notes: string | null;
}

function mapVitalRow(row: VitalRow): VitalRecord {
  return {
    id: row.id,
    type: row.type,
    label: row.label,
    value: row.value,
    unit: row.unit,
    numericValue: Number(row.numeric_value),
    status: row.status,
    measuredAt: row.measured_at,
    trend: row.trend,
    trendLabel: row.trend_label,
    normalRange: row.normal_range,
    history: (row.history ?? []).map((n) => Number(n)),
  };
}

function mapAppointmentRow(row: AppointmentRow): DoctorAppointment {
  return {
    id: row.id,
    doctorName: row.doctor_name,
    specialty: row.specialty,
    clinic: row.clinic,
    dateLabel: row.date_label,
    timeLabel: row.time_label,
    type: row.type,
    status: row.status,
    notes: row.notes ?? undefined,
  };
}

export const healthService = {
  getVitals(): VitalRecord[] {
    return SAMPLE_VITALS;
  },

  getAppointments(): DoctorAppointment[] {
    return SAMPLE_APPOINTMENTS;
  },

  async fetchVitals(userId: string): Promise<VitalRecord[] | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('vitals')
      .select('*')
      .eq('user_id', userId)
      .returns<VitalRow[]>();

    if (error || !data) return null;
    return data.map(mapVitalRow);
  },

  async upsertVital(userId: string, vital: VitalRecord): Promise<void> {
    if (!supabase) return;
    await supabase.from('vitals').upsert(
      {
        user_id: userId,
        type: vital.type,
        label: vital.label,
        value: vital.value,
        unit: vital.unit,
        numeric_value: vital.numericValue,
        status: vital.status,
        measured_at: vital.measuredAt,
        trend: vital.trend,
        trend_label: vital.trendLabel,
        normal_range: vital.normalRange,
        history: vital.history,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,type' }
    );
  },

  async fetchAppointments(userId: string): Promise<DoctorAppointment[] | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: true })
      .returns<AppointmentRow[]>();

    if (error || !data) return null;
    return data.map(mapAppointmentRow);
  },
};
