import type { LoginPayload, RegisterPayload, UserProfile } from '@/types';
import { SAMPLE_USER } from '@/constants/sampleData';

/**
 * Frontend-only authentication service stub.
 * Swap these methods with Firebase Auth or a REST API later without touching screens.
 */
export const authService = {
  async login(payload: LoginPayload): Promise<UserProfile> {
    const emailName = payload.email.split('@')[0]?.replace(/[._-]/g, ' ').trim();
    const displayFirst = emailName
      ? emailName.split(' ')[0].charAt(0).toUpperCase() + emailName.split(' ')[0].slice(1)
      : SAMPLE_USER.firstName;

    return {
      ...SAMPLE_USER,
      email: payload.email.trim().toLowerCase(),
      firstName: displayFirst,
      fullName: emailName
        ? emailName
            .split(' ')
            .map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1) : ''))
            .join(' ')
        : SAMPLE_USER.fullName,
    };
  },

  async register(payload: RegisterPayload): Promise<UserProfile> {
    const cleanName = payload.fullName.trim();
    const firstName = cleanName.split(' ')[0] || SAMPLE_USER.firstName;

    return {
      ...SAMPLE_USER,
      fullName: cleanName,
      firstName,
      email: payload.email.trim().toLowerCase(),
    };
  },

  async logout(): Promise<void> {
    // Future: revoke session token / clear secure store
  },
};
