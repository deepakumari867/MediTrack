export interface UserProfile {
  id: string;
  fullName: string;
  firstName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  bloodGroup: string;
  allergies: string[];
  primaryPhysician: string;
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
  memberSince: string;
}

export interface UserPreferences {
  doseReminders: boolean;
  refillAlerts: boolean;
  appointmentAlerts: boolean;
  quietHoursEnabled: boolean;
  soundEnabled: boolean;
  unitSystem: 'metric' | 'imperial';
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}
