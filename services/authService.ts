import Constants, { ExecutionEnvironment } from 'expo-constants';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';

import { SAMPLE_PREFERENCES, SAMPLE_USER } from '@/constants/sampleData';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import type { LoginPayload, RegisterPayload, UserPreferences, UserProfile } from '@/types';

WebBrowser.maybeCompleteAuthSession();

function getOAuthRedirectUri(): string {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    return `${window.location.origin}/auth/callback`;
  }

  // In Expo Go, custom app schemes (`meditrack://`) aren't registered by the OS,
  // and `Linking.createURL` clears `hostUri` when `scheme` is set in app.json.
  // Build the exact `exp://<hostUri>/--/auth/callback` link directly instead.
  const isExpoGo =
    Constants.executionEnvironment === ExecutionEnvironment.StoreClient ||
    Constants.appOwnership === 'expo';
  const hostUri = Constants.expoConfig?.hostUri;

  if (isExpoGo && hostUri) {
    return `exp://${hostUri}/--/auth/callback`;
  }

  // Standalone APK / dev build
  return Linking.createURL('auth/callback', { scheme: 'meditrack' });
}

function extractAuthParams(url: string): {
  accessToken?: string;
  refreshToken?: string;
  code?: string;
  errorDescription?: string;
} {
  const hashIndex = url.indexOf('#');
  const queryIndex = url.indexOf('?');

  const params = new URLSearchParams();
  if (queryIndex !== -1) {
    const queryEnd = hashIndex !== -1 && hashIndex > queryIndex ? hashIndex : url.length;
    const queryStr = url.slice(queryIndex + 1, queryEnd);
    new URLSearchParams(queryStr).forEach((v, k) => params.set(k, v));
  }
  if (hashIndex !== -1) {
    const hashStr = url.slice(hashIndex + 1);
    new URLSearchParams(hashStr).forEach((v, k) => params.set(k, v));
  }

  return {
    accessToken: params.get('access_token') ?? undefined,
    refreshToken: params.get('refresh_token') ?? undefined,
    code: params.get('code') ?? undefined,
    errorDescription:
      params.get('error_description') ?? params.get('error') ?? undefined,
  };
}

interface ProfileRow {
  id: string;
  full_name: string;
  first_name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  blood_group: string;
  allergies: string[] | null;
  primary_physician: string;
  emergency_contact_name: string;
  emergency_contact_relation: string;
  emergency_contact_phone: string;
  preferences: UserPreferences | null;
  created_at: string;
}

function mapProfileRow(row: ProfileRow): { profile: UserProfile; preferences: UserPreferences } {
  const memberDate = new Date(row.created_at);
  const memberSince = Number.isNaN(memberDate.getTime())
    ? SAMPLE_USER.memberSince
    : memberDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return {
    profile: {
      id: row.id,
      fullName: row.full_name || SAMPLE_USER.fullName,
      firstName: row.first_name || row.full_name?.split(' ')[0] || 'User',
      email: row.email,
      phone: row.phone || '',
      dateOfBirth: row.date_of_birth || 'Not set',
      bloodGroup: row.blood_group || 'O+',
      allergies: row.allergies ?? [],
      primaryPhysician: row.primary_physician || 'Not set',
      emergencyContact: {
        name: row.emergency_contact_name || 'Not set',
        relation: row.emergency_contact_relation || '',
        phone: row.emergency_contact_phone || '',
      },
      memberSince,
    },
    preferences: {
      ...SAMPLE_PREFERENCES,
      ...(row.preferences ?? {}),
    },
  };
}

/**
 * Auth & Profile service connected to Supabase when configured in `.env`.
 * Automatically falls back to local preview mode if anon key is missing.
 */
export const authService = {
  async fetchProfile(userId: string): Promise<{ profile: UserProfile; preferences: UserPreferences } | null> {
    if (!supabase) return null;

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle<ProfileRow>();

    if (error || !data) return null;
    return mapProfileRow(data);
  },

  async login(payload: LoginPayload): Promise<{
    profile: UserProfile;
    preferences: UserPreferences;
    userId: string | null;
  }> {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: payload.email.trim().toLowerCase(),
        password: payload.password,
      });

      if (error) throw new Error(error.message);
      const userId = data.user?.id ?? null;

      if (userId) {
        const fetched = await authService.fetchProfile(userId);
        if (fetched) return { ...fetched, userId };
      }

      const fallbackName =
        (data.user?.user_metadata?.full_name as string | undefined) ||
        payload.email.split('@')[0] ||
        SAMPLE_USER.firstName;

      return {
        profile: {
          ...SAMPLE_USER,
          id: userId ?? SAMPLE_USER.id,
          email: payload.email.trim().toLowerCase(),
          fullName: fallbackName,
          firstName: fallbackName.split(' ')[0] || fallbackName,
        },
        preferences: SAMPLE_PREFERENCES,
        userId,
      };
    }

    // Frontend preview fallback (when `.env` key is not yet provided)
    const emailName = payload.email.split('@')[0]?.replace(/[._-]/g, ' ').trim();
    const displayFirst = emailName
      ? emailName.split(' ')[0].charAt(0).toUpperCase() + emailName.split(' ')[0].slice(1)
      : SAMPLE_USER.firstName;

    return {
      profile: {
        ...SAMPLE_USER,
        email: payload.email.trim().toLowerCase(),
        firstName: displayFirst,
        fullName: emailName
          ? emailName
              .split(' ')
              .map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1) : ''))
              .join(' ')
          : SAMPLE_USER.fullName,
      },
      preferences: SAMPLE_PREFERENCES,
      userId: null,
    };
  },

  async register(payload: RegisterPayload): Promise<{
    profile: UserProfile;
    preferences: UserPreferences;
    userId: string | null;
    needsEmailConfirmation: boolean;
  }> {
    const cleanName = payload.fullName.trim();
    const firstName = cleanName.split(' ')[0] || SAMPLE_USER.firstName;
    const cleanEmail = payload.email.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password: payload.password,
        options: {
          data: {
            full_name: cleanName,
          },
        },
      });

      if (error) throw new Error(error.message);

      const userId = data.user?.id ?? null;
      const needsEmailConfirmation = !data.session;

      if (userId && data.session) {
        await supabase.from('profiles').upsert({
          id: userId,
          full_name: cleanName,
          first_name: firstName,
          email: cleanEmail,
        });
      }

      return {
        profile: {
          ...SAMPLE_USER,
          id: userId ?? SAMPLE_USER.id,
          fullName: cleanName,
          firstName,
          email: cleanEmail,
          allergies: [],
        },
        preferences: SAMPLE_PREFERENCES,
        userId,
        needsEmailConfirmation,
      };
    }

    return {
      profile: {
        ...SAMPLE_USER,
        fullName: cleanName,
        firstName,
        email: cleanEmail,
      },
      preferences: SAMPLE_PREFERENCES,
      userId: null,
      needsEmailConfirmation: false,
    };
  },

  async updatePreferences(userId: string, preferences: UserPreferences): Promise<void> {
    if (!supabase) return;
    await supabase
      .from('profiles')
      .update({
        preferences,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId);
  },

  async signInWithGoogle(): Promise<{
    profile: UserProfile;
    preferences: UserPreferences;
    userId: string | null;
  } | null> {
    if (!isSupabaseConfigured || !supabase) {
      return {
        profile: SAMPLE_USER,
        preferences: SAMPLE_PREFERENCES,
        userId: null,
      };
    }

    const redirectTo = getOAuthRedirectUri();

    console.log('[MediTrack Google OAuth] redirectTo =', redirectTo);

    if (Platform.OS === 'web') {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
          queryParams: { prompt: 'select_account' },
        },
      });
      if (error) throw new Error(error.message);
      // On web the browser navigates to Google directly; /auth/callback completes session.
      return null;
    }

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
        skipBrowserRedirect: true,
        queryParams: { prompt: 'select_account' },
      },
    });

    if (error) throw new Error(error.message);
    if (!data?.url) throw new Error('Could not start Google sign-in.');

    const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
    if (result.type !== 'success' || !result.url) {
      return null; // User cancelled or closed the browser sheet
    }

    const { accessToken, refreshToken, code, errorDescription } = extractAuthParams(result.url);
    if (errorDescription) {
      throw new Error(decodeURIComponent(errorDescription.replace(/\+/g, ' ')));
    }

    let sessionUser = null;
    if (accessToken && refreshToken) {
      const { data: sessionData, error: sessionErr } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });
      if (sessionErr) throw new Error(sessionErr.message);
      sessionUser = sessionData.user;
    } else if (code) {
      const { data: sessionData, error: codeErr } =
        await supabase.auth.exchangeCodeForSession(code);
      if (codeErr) throw new Error(codeErr.message);
      sessionUser = sessionData.user;
    } else {
      throw new Error('Google sign-in completed, but no session token was returned.');
    }

    const userId = sessionUser?.id ?? null;
    // Fetch profile non-blocking with a short fallback so login completes immediately.
    if (userId) {
      try {
        const fetched = await authService.fetchProfile(userId);
        if (fetched) return { ...fetched, userId };
      } catch {
        // Use metadata fallback below if profile row is still initializing.
      }
    }

    const displayName =
      (sessionUser?.user_metadata?.full_name as string | undefined) ||
      (sessionUser?.user_metadata?.name as string | undefined) ||
      sessionUser?.email?.split('@')[0] ||
      SAMPLE_USER.firstName;

    return {
      profile: {
        ...SAMPLE_USER,
        id: userId ?? SAMPLE_USER.id,
        email: sessionUser?.email ?? SAMPLE_USER.email,
        fullName: displayName,
        firstName: displayName.split(' ')[0] || displayName,
        allergies: [],
      },
      preferences: SAMPLE_PREFERENCES,
      userId,
    };
  },

  async completeAuthRedirect(url: string): Promise<boolean> {
    if (!supabase) return false;
    const { accessToken, refreshToken, code, errorDescription } = extractAuthParams(url);
    if (errorDescription) {
      throw new Error(decodeURIComponent(errorDescription.replace(/\+/g, ' ')));
    }
    if (accessToken && refreshToken) {
      const { error } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });
      return !error;
    }
    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      return !error;
    }
    const { data } = await supabase.auth.getSession();
    return Boolean(data.session);
  },

  async logout(): Promise<void> {
    if (supabase) {
      await supabase.auth.signOut();
    }
  },
};
