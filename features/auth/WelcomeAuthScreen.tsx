import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { AppIcon } from '@/components/ui';
import { Colors, Layout, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';

const HAND_CUP_RATIO = 679 / 494;

export function WelcomeAuthScreen() {
  const { isAuthenticated, loginWithGoogle, completeOnboarding } = useAppState();
  const { width, height } = useWindowDimensions();
  const [isLoadingGoogle, setIsLoadingGoogle] = useState(false);

  // If Supabase restores session via callback / deep link, jump straight to Dashboard.
  useEffect(() => {
    if (isAuthenticated) {
      setIsLoadingGoogle(false);
      router.replace('/(tabs)');
    }
  }, [isAuthenticated]);

  const shellWidth = Math.min(width, Layout.maxContentWidth);
  const imageWidth = Math.min(shellWidth * 0.92, height * 0.56);
  const imageHeight = imageWidth / HAND_CUP_RATIO;

  const handleGoogleSignIn = async () => {
    setIsLoadingGoogle(true);
    try {
      const signedIn = await loginWithGoogle();
      if (signedIn) {
        router.replace('/(tabs)');
      }
    } catch (err) {
      Alert.alert(
        'Google Sign-In unavailable',
        err instanceof Error
          ? `${err.message}\n\nMake sure Google provider is enabled in Supabase Authentication → Providers.`
          : 'Please enable Google provider in Supabase or sign in with email & password.'
      );
    } finally {
      setIsLoadingGoogle(false);
    }
  };

  const handlePhoneSignIn = () => {
    completeOnboarding();
    router.push('/(auth)/login');
  };

  const handleSignUp = () => {
    completeOnboarding();
    router.push('/(auth)/register');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar style="dark" />

      {/* Subtle watermark emblem matching the clean reference aesthetic */}
      <View pointerEvents="none" style={styles.watermarkLayer}>
        <View style={styles.watermarkCircle} />
        <View style={styles.watermarkRing} />
      </View>

      <View style={[styles.shell, { width: shellWidth }]}>
        {/* Top welcome heading */}
        <View style={styles.headerBlock}>
          <Text style={styles.title}>{'Welcome To\nMediTrack'}</Text>
          <Text style={styles.subtitle}>Your Trusted Health Companion Made Simple.</Text>
        </View>

        {/* Centerpiece real gloved hand holding colorful capsules cup */}
        <View style={styles.heroWrap}>
          <Image
            source={require('@/assets/images/welcome-hand-cup.png')}
            style={[styles.heroImage, { width: imageWidth, height: imageHeight }]}
            resizeMode="contain"
            accessibilityLabel="Medical gloved hand holding medicine capsules"
          />
        </View>

        {/* Bottom pill actions */}
        <View style={styles.actionsBlock}>
          <Pressable
            onPress={handleGoogleSignIn}
            disabled={isLoadingGoogle}
            accessibilityRole="button"
            accessibilityLabel="Sign in with Google"
            style={({ pressed }) => [
              styles.googleButton,
              pressed && styles.pressed,
              isLoadingGoogle && styles.disabled,
            ]}>
            {isLoadingGoogle ? (
              <ActivityIndicator color={Palette.white} size="small" />
            ) : (
              <>
                <View style={styles.googleIconWrap}>
                  <Text style={styles.googleG}>G</Text>
                </View>
                <Text style={styles.googleButtonText}>Sign in with Google</Text>
              </>
            )}
          </Pressable>

          <Pressable
            onPress={handlePhoneSignIn}
            accessibilityRole="button"
            accessibilityLabel="Sign in with Phone"
            style={({ pressed }) => [styles.phoneButton, pressed && styles.pressed]}>
            <AppIcon name="phone" size={18} color={Colors.primaryDark} weight="semibold" />
            <Text style={styles.phoneButtonText}>Sign in with Phone</Text>
          </Pressable>

          <View style={styles.signUpRow}>
            <Text style={styles.signUpPrompt}>Don&apos;t Have An Account?</Text>
            <Pressable onPress={handleSignUp} hitSlop={10} accessibilityRole="button">
              <Text style={styles.signUpLink}>Sign Up</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F3FC',
    alignItems: 'center',
    overflow: 'hidden',
  },
  watermarkLayer: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  watermarkCircle: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 210,
    borderWidth: 52,
    borderColor: 'rgba(214, 221, 244, 0.42)',
    top: 90,
  },
  watermarkRing: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(255, 255, 255, 0.42)',
    top: 180,
  },
  shell: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.xl,
  },
  headerBlock: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    zIndex: 1,
  },
  title: {
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '800',
    letterSpacing: -0.8,
    color: Colors.primaryDark,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: Spacing.sm + 2,
    fontSize: 13.5,
    lineHeight: 20,
    fontWeight: '500',
    color: Colors.textSecondary,
    textAlign: 'center',
    maxWidth: 290,
  },
  heroWrap: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginVertical: Spacing.sm,
  },
  heroImage: {
    marginLeft: -2,
  },
  actionsBlock: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
    alignItems: 'center',
    zIndex: 1,
  },
  googleButton: {
    width: '100%',
    height: 52,
    borderRadius: Radii.pill,
    backgroundColor: Colors.primaryDark,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm + 2,
    ...Shadows.elevated,
  },
  googleIconWrap: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleG: {
    fontSize: 14,
    fontWeight: '900',
    color: Colors.primaryDark,
    marginTop: -1,
  },
  googleButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: Palette.white,
    letterSpacing: -0.1,
  },
  phoneButton: {
    width: '100%',
    height: 52,
    borderRadius: Radii.pill,
    backgroundColor: Palette.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm + 2,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Shadows.card,
  },
  phoneButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.primaryDark,
    letterSpacing: -0.1,
  },
  signUpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginTop: Spacing.xs,
  },
  signUpPrompt: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  signUpLink: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  disabled: {
    opacity: 0.65,
  },
});
