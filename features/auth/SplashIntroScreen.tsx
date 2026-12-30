import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Image,
  Platform,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';

import { Colors, Palette, Shadows, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';

const SPLASH_DURATION_MS = 3200;
const SPLASH_BG = '#E8EBFA';
const USE_NATIVE_DRIVER = Platform.OS !== 'web';

const LEFT_HAND_RATIO = 645 / 315;
const RIGHT_HAND_RATIO = 628 / 315;

export function SplashIntroScreen() {
  const { hasCompletedOnboarding, isAuthenticated } = useAppState();
  const { width } = useWindowDimensions();

  const authStateRef = useRef({ isAuthenticated, hasCompletedOnboarding });
  useEffect(() => {
    authStateRef.current = { isAuthenticated, hasCompletedOnboarding };
    if (isAuthenticated) {
      router.replace('/(tabs)');
    }
  }, [hasCompletedOnboarding, isAuthenticated]);

  // Keep stage proportions crisp on phones, tablets, and web previews
  const stageWidth = Math.min(width, 520);
  const handWidth = stageWidth * 0.51;
  const leftHandHeight = handWidth / LEFT_HAND_RATIO;
  const rightHandHeight = handWidth / RIGHT_HAND_RATIO;
  const handStageHeight = Math.max(leftHandHeight, rightHandHeight) + 12;

  // Animation values
  const leftHandX = useRef(new Animated.Value(-handWidth * 1.15)).current;
  const rightHandX = useRef(new Animated.Value(handWidth * 1.15)).current;
  const handsOpacity = useRef(new Animated.Value(0)).current;

  const logoScale = useRef(new Animated.Value(0.45)).current;
  const logoY = useRef(new Animated.Value(28)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const glowScale = useRef(new Animated.Value(0.5)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  const textOpacity = useRef(new Animated.Value(0)).current;
  const textY = useRef(new Animated.Value(12)).current;
  const barAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 1. Progress bar runs gently across the full splash window
    Animated.timing(barAnim, {
      toValue: 1,
      duration: SPLASH_DURATION_MS - 300,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }).start();

    // 2. Doctor (left) & patient (right) hands glide in together
    const handsEntrance = Animated.parallel([
      Animated.timing(handsOpacity, {
        toValue: 1,
        duration: 420,
        easing: Easing.out(Easing.quad),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.timing(leftHandX, {
        toValue: -stageWidth * 0.03,
        duration: 920,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.timing(rightHandX, {
        toValue: stageWidth * 0.03,
        duration: 920,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    ]);

    // 3. Soft glow + MediTrack logo float up right above the hands
    const logoReveal = Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 420,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 6,
        tension: 58,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.spring(logoY, {
        toValue: 0,
        friction: 7,
        tension: 52,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.timing(glowOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.spring(glowScale, {
        toValue: 1,
        friction: 7,
        tension: 44,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    ]);

    // 4. Wordmark & tagline fade in neatly under the hands
    const textReveal = Animated.parallel([
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 480,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.timing(textY, {
        toValue: 0,
        duration: 480,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    ]);

    // Play choreography smoothly with gentle overlap (hands -> logo floats up -> title appears)
    const sequence = Animated.parallel([
      handsEntrance,
      Animated.sequence([Animated.delay(560), logoReveal]),
      Animated.sequence([Animated.delay(1020), textReveal]),
    ]);
    sequence.start();

    // Gentle continuous breathing float on the logo once revealed
    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -6,
          duration: 1100,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1100,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ])
    );
    const floatTimer = setTimeout(() => floatLoop.start(), 1200);

    const navTimer = setTimeout(() => {
      const current = authStateRef.current;
      if (current.isAuthenticated) {
        router.replace('/(tabs)');
      } else if (current.hasCompletedOnboarding) {
        router.replace('/(auth)/login');
      } else {
        router.replace('/onboarding');
      }
    }, SPLASH_DURATION_MS);

    return () => {
      clearTimeout(floatTimer);
      clearTimeout(navTimer);
      floatLoop.stop();
    };
  }, [
    barAnim,
    floatAnim,
    glowOpacity,
    glowScale,
    handWidth,
    handsOpacity,
    leftHandX,
    logoOpacity,
    logoScale,
    logoY,
    rightHandX,
    stageWidth,
    textOpacity,
    textY,
  ]);

  const progressWidth = barAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Soft ambient background halos matching the lavender-ice theme */}
      <View style={styles.haloTop} />
      <View style={styles.haloBottom} />

      <View style={[styles.centerStage, { width: stageWidth }]}>
        {/* MediTrack logo sign rising smoothly above the two hands */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: logoOpacity,
              transform: [
                { translateY: Animated.add(logoY, floatAnim) },
                { scale: logoScale },
              ],
            },
          ]}>
          <Animated.View
            style={[
              styles.logoGlowOuter,
              { opacity: glowOpacity, transform: [{ scale: glowScale }] },
            ]}
          />
          <Animated.View
            style={[
              styles.logoGlowInner,
              { opacity: glowOpacity, transform: [{ scale: glowScale }] },
            ]}
          />
          <View style={styles.logoFrame}>
            <Image
              source={require('@/assets/images/meditrack-logo.png')}
              style={styles.logoImage}
              resizeMode="contain"
              accessibilityLabel="MediTrack logo"
            />
          </View>
        </Animated.View>

        {/* Doctor (left) & patient (right) hands gliding toward the center */}
        <View style={[styles.handsRow, { height: handStageHeight, width: stageWidth }]}>
          <Animated.Image
            source={require('@/assets/images/doctor-hand-left.png')}
            resizeMode="contain"
            accessibilityLabel="Doctor's caring hand"
            style={[
              styles.handImage,
              styles.leftHand,
              {
                width: handWidth,
                height: leftHandHeight,
                opacity: handsOpacity,
                transform: [{ translateX: leftHandX }],
              },
            ]}
          />

          <Animated.Image
            source={require('@/assets/images/patient-hand-right.png')}
            resizeMode="contain"
            accessibilityLabel="Patient's hand"
            style={[
              styles.handImage,
              styles.rightHand,
              {
                width: handWidth,
                height: rightHandHeight,
                opacity: handsOpacity,
                transform: [{ translateX: rightHandX }],
              },
            ]}
          />
        </View>

        {/* Brand wordmark & tagline */}
        <Animated.View
          style={[
            styles.textBlock,
            { opacity: textOpacity, transform: [{ translateY: textY }] },
          ]}>
          <Text style={styles.wordmark}>
            Medi<Text style={styles.wordmarkAccent}>Track</Text>
          </Text>
          <Text style={styles.tagline}>Smart Medicine &amp; Health Management</Text>
        </Animated.View>
      </View>

      <Animated.View style={[styles.footer, { opacity: textOpacity }]}>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
        </View>
        <Text style={styles.footerText}>Caring hands. Smarter health.</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SPLASH_BG,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  haloTop: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: Palette.white,
    opacity: 0.45,
    top: -120,
    right: -100,
  },
  haloBottom: {
    position: 'absolute',
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: Palette.teal200,
    opacity: 0.34,
    bottom: -150,
    left: -110,
  },
  centerStage: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
    zIndex: 2,
  },
  logoGlowOuter: {
    position: 'absolute',
    width: 148,
    height: 148,
    borderRadius: 74,
    backgroundColor: 'rgba(255,255,255,0.52)',
  },
  logoGlowInner: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(88,176,167,0.16)',
  },
  logoFrame: {
    width: 98,
    height: 98,
    borderRadius: 24,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: SPLASH_BG,
    ...Shadows.elevated,
  },
  logoImage: {
    width: 102,
    height: 102,
  },
  handsRow: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'visible',
  },
  handImage: {
    position: 'absolute',
  },
  leftHand: {
    left: 0,
  },
  rightHand: {
    right: 0,
  },
  textBlock: {
    alignItems: 'center',
    marginTop: Spacing.lg,
    paddingHorizontal: Spacing.xl,
  },
  wordmark: {
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '800',
    letterSpacing: -0.8,
    color: Colors.primary,
  },
  wordmarkAccent: {
    color: Colors.primaryLight,
  },
  tagline: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: Colors.textSecondary,
    textAlign: 'center',
    maxWidth: 280,
  },
  footer: {
    position: 'absolute',
    bottom: 54,
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: Spacing.xxl,
    gap: Spacing.md,
  },
  progressTrack: {
    width: 148,
    height: 4,
    borderRadius: 999,
    backgroundColor: Palette.teal200,
    overflow: 'hidden',
  },
  progressFill: {
    height: 4,
    borderRadius: 999,
    backgroundColor: Colors.primary,
  },
  footerText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.textMuted,
    letterSpacing: 0.2,
  },
});
