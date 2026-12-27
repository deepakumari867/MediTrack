import type { DoctorAppointment, VitalRecord } from '@/types';
import { SAMPLE_APPOINTMENTS, SAMPLE_VITALS } from '@/constants/sampleData';

/**
 * Frontend-only health records service stub.
 * Ready to swap with backend storage or HealthKit/Health Connect sync.
 */
export const healthService = {
  getVitals(): VitalRecord[] {
    return SAMPLE_VITALS;
  },

  getAppointments(): DoctorAppointment[] {
    return SAMPLE_APPOINTMENTS;
  },
};
