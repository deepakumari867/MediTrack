import React, { useEffect } from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, View } from 'react-native';
import * as Linking from 'expo-linking';
import { router } from 'expo-router';

import { Colors, Palette, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';
import { authService } from '@/services';

/**
 * Handles returning OAuth redirects (`meditrack://auth/callback`, `exp://.../auth/callback`,
 * and `http://localhost:8081/auth/callback`) on native and web.
 */
export default function AuthCallbackRoute() {
  const { isAuthenticated } = useAppState();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/(tabs)');
      return;
    }

    let active = true;

    const finalize = async () => {
      try {
        const callbackUrl =
          Platform.OS === 'web' && typeof window !== 'undefined'
            ? window.location.href
            : await Linking.getInitialURL();

        if (callbackUrl) {
          const ok = await authService.completeAuthRedirect(callbackUrl);
          if (active && ok) {
            router.replace('/(tabs)');
            return;
          }
        }
      } catch {
        // Fall through to welcome screen cleanly if token exchange fails.
      }

      if (active) {
        router.replace('/(auth)/welcome');
      }
    };

    const timer = setTimeout(() => {
      void finalize();
    }, 200);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [isAuthenticated]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={Colors.primaryDark} />
      <Text style={styles.text}>Signing you in...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.slate50,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  text: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
});
