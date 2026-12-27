import React, { useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { AppIcon, AppLogo, Badge, Button } from '@/components/ui';
import type { AppIconName } from '@/constants/icons';
import { Colors, Layout, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';
import { useResponsive } from '@/hooks/useResponsive';

interface OnboardingSlide {
  id: string;
  badge: string;
  title: string;
  description: string;
  icon: AppIconName;
  accentBg: string;
  accentColor: string;
  highlightLeft: { icon: AppIconName; label: string; value: string };
  highlightRight: { icon: AppIconName; label: string; value: string };
}

const SLIDES: OnboardingSlide[] = [
  {
    id: 'medicines',
    badge: 'Medicine Organizer',
    title: 'Keep every prescription clearly organized',
    description:
      'View dosages, meal instructions, and refill levels in one calm place so your daily routine stays effortless.',
    icon: 'pillFilled',
    accentBg: Palette.teal50,
    accentColor: Palette.teal600,
    highlightLeft: { icon: 'checkCircle', label: 'Daily log', value: 'One-tap' },
    highlightRight: { icon: 'sun', label: 'Schedule', value: 'By time slot' },
  },
  {
    id: 'reminders',
    badge: 'Smart Reminders',
    title: 'Never miss an important dose again',
    description:
      'Schedule gentle, reliable medicine alerts tailored to your mornings, meals, and bedtime routine.',
    icon: 'bellFilled',
    accentBg: Palette.sky100,
    accentColor: Palette.sky600,
    highlightLeft: { icon: 'alarm', label: 'Alerts', value: 'Custom times' },
    highlightRight: { icon: 'refresh', label: 'Repeats', value: 'Flexible' },
  },
  {
    id: 'health',
    badge: 'Health Records',
    title: 'Track vitals and doctor visits together',
    description:
      'Monitor blood pressure, heart rate, blood glucose, and weight alongside upcoming appointments.',
    icon: 'heartFilled',
    accentBg: Palette.emerald100,
    accentColor: Palette.emerald600,
    highlightLeft: { icon: 'pulse', label: 'Vitals', value: '4 key metrics' },
    highlightRight: { icon: 'doctor', label: 'Visits', value: 'Always ready' },
  },
];

export function OnboardingScreen() {
  const { completeOnboarding } = useAppState();
  const { width, isSmallPhone } = useResponsive();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList<OnboardingSlide>>(null);

  const slideWidth = Math.min(width, Layout.maxContentWidth);
  const isLastSlide = activeIndex === SLIDES.length - 1;

  const handleMomentumEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const nextIndex = Math.round(offsetX / slideWidth);
    setActiveIndex(Math.max(0, Math.min(SLIDES.length - 1, nextIndex)));
  };

  const handleSkip = () => {
    completeOnboarding();
    router.replace('/(auth)/login');
  };

  const handleNext = () => {
    if (isLastSlide) {
      completeOnboarding();
      router.replace('/(auth)/register');
      return;
    }
    const nextIndex = activeIndex + 1;
    flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    setActiveIndex(nextIndex);
  };

  const handleGoToLogin = () => {
    completeOnboarding();
    router.replace('/(auth)/login');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar style="dark" />

      <View style={styles.centeredShell}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <View style={styles.brandInline}>
            <AppLogo size="sm" />
            <Text style={styles.brandText}>
              Medi<Text style={styles.brandAccent}>Track</Text>
            </Text>
          </View>
          {!isLastSlide ? (
            <Pressable onPress={handleSkip} hitSlop={10} accessibilityRole="button">
              <Text style={styles.skipText}>Skip</Text>
            </Pressable>
          ) : (
            <View style={{ width: 40 }} />
          )}
        </View>

        {/* Slides */}
        <FlatList
          ref={flatListRef}
          data={SLIDES}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          bounces={false}
          onMomentumScrollEnd={handleMomentumEnd}
          getItemLayout={(_, index) => ({
            length: slideWidth,
            offset: slideWidth * index,
            index,
          })}
          style={{ width: slideWidth }}
          renderItem={({ item }) => (
            <View style={[styles.slide, { width: slideWidth }]}>
              {/* Layered healthcare visual card */}
              <View style={[styles.heroCard, { backgroundColor: item.accentBg }]}>
                <View style={styles.heroCircleLg} />
                <View style={styles.heroCircleSm} />

                <View style={styles.iconBadge}>
                  <AppIcon name={item.icon} size={isSmallPhone ? 40 : 48} color={item.accentColor} weight="semibold" />
                </View>

                <View style={styles.miniRow}>
                  <View style={styles.miniStat}>
                    <AppIcon name={item.highlightLeft.icon} size={16} color={item.accentColor} />
                    <View>
                      <Text style={styles.miniLabel}>{item.highlightLeft.label}</Text>
                      <Text style={styles.miniValue}>{item.highlightLeft.value}</Text>
                    </View>
                  </View>

                  <View style={styles.miniStat}>
                    <AppIcon name={item.highlightRight.icon} size={16} color={item.accentColor} />
                    <View>
                      <Text style={styles.miniLabel}>{item.highlightRight.label}</Text>
                      <Text style={styles.miniValue}>{item.highlightRight.value}</Text>
                    </View>
                  </View>
                </View>
              </View>

              <View style={styles.copyBlock}>
                <Badge label={item.badge} variant="primary" size="md" style={styles.badge} />
                <Text style={[styles.title, isSmallPhone && styles.titleSmall]}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
              </View>
            </View>
          )}
        />

        {/* Pagination + CTA footer */}
        <View style={styles.footer}>
          <View style={styles.dotsRow}>
            {SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <View
                  key={slide.id}
                  style={[styles.dot, isActive && styles.dotActive]}
                />
              );
            })}
          </View>

          <Button
            title={isLastSlide ? 'Get Started' : 'Continue'}
            onPress={handleNext}
            size="lg"
            icon="arrowRight"
            iconPosition="right"
            fullWidth
          />

          <View style={styles.signInRow}>
            <Text style={styles.signInPrompt}>Already have an account?</Text>
            <Pressable onPress={handleGoToLogin} hitSlop={8}>
              <Text style={styles.signInLink}>Sign in</Text>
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
    backgroundColor: Colors.background,
    alignItems: 'center',
  },
  centeredShell: {
    flex: 1,
    width: '100%',
    maxWidth: Layout.maxContentWidth,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.sm,
  },
  brandInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  brandText: {
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.4,
    color: Colors.text,
  },
  brandAccent: {
    color: Colors.primary,
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  slide: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    justifyContent: 'center',
  },
  heroCard: {
    borderRadius: Radii.xl,
    paddingVertical: Spacing.xxxl,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.borderLight,
    marginBottom: Spacing.xl,
    gap: Spacing.xl,
  },
  heroCircleLg: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: 'rgba(255,255,255,0.52)',
    top: -60,
    right: -50,
  },
  heroCircleSm: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.45)',
    bottom: -40,
    left: -25,
  },
  iconBadge: {
    width: 96,
    height: 96,
    borderRadius: 30,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.elevated,
  },
  miniRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    width: '100%',
  },
  miniStat: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.surface,
    borderRadius: Radii.md,
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.md,
    ...Shadows.card,
  },
  miniLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  miniValue: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
  },
  copyBlock: {
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
  },
  badge: {
    alignSelf: 'center',
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 26,
    lineHeight: 33,
    fontWeight: '800',
    letterSpacing: -0.5,
    color: Colors.text,
    textAlign: 'center',
  },
  titleSmall: {
    fontSize: 22,
    lineHeight: 29,
  },
  description: {
    marginTop: Spacing.sm + 2,
    fontSize: 15,
    lineHeight: 23,
    color: Colors.textSecondary,
    textAlign: 'center',
    maxWidth: 340,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    paddingTop: Spacing.md,
    gap: Spacing.base,
    alignItems: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
  },
  dotActive: {
    width: 26,
    backgroundColor: Colors.primary,
  },
  signInRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  signInPrompt: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  signInLink: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
  },
});
