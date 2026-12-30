import React, { useRef, useState } from 'react';
import {
  FlatList,
  Image,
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

import { AppIcon } from '@/components/ui';
import { Colors, Layout, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';
import { useResponsive } from '@/hooks/useResponsive';

interface OnboardingSlide {
  id: 'medicines' | 'reminders' | 'health';
  step: string;
  tag: string;
  title: string;
  description: string;
  stageBg: string;
  accentColor: string;
}

const SLIDES: OnboardingSlide[] = [
  {
    id: 'medicines',
    step: '01',
    tag: 'Medicine Organizer',
    title: 'Keep every medicine\nclearly organized',
    description:
      'Track dosages, meal timings, and stock levels in one calm place so your daily routine stays effortless.',
    stageBg: Palette.amber100,
    accentColor: Palette.amber600,
  },
  {
    id: 'reminders',
    step: '02',
    tag: 'Smart Reminders',
    title: 'Never miss an\nimportant dose',
    description:
      'Set gentle alerts tailored to your mornings, meals, and bedtime so every tablet is taken right on time.',
    stageBg: Palette.sky100,
    accentColor: Colors.primaryDark,
  },
  {
    id: 'health',
    step: '03',
    tag: 'Health Records',
    title: 'Track vitals & visits\nall together',
    description:
      'Monitor blood pressure, heart rate, glucose, and weight alongside your upcoming doctor appointments.',
    stageBg: Palette.emerald100,
    accentColor: Palette.emerald600,
  },
];

function MedicinesPreviewVisual() {
  return (
    <View style={visualStyles.stack}>
      <View style={visualStyles.topPillRow}>
        <View style={visualStyles.darkChip}>
          <AppIcon name="pillFilled" size={13} color={Palette.white} />
          <Text style={visualStyles.darkChipText}>Today · 4 Active</Text>
        </View>
        <View style={visualStyles.softWhiteChip}>
          <Text style={visualStyles.softWhiteChipText}>On track 85%</Text>
        </View>
      </View>

      {/* Card 1 — amber tint (mirrors reference Aciclovir card) */}
      <View style={[visualStyles.medCard, { backgroundColor: Palette.white }]}>
        <View style={[visualStyles.medIconBox, { backgroundColor: Palette.amber100 }]}>
          <AppIcon name="pillFilled" size={20} color={Palette.amber600} weight="semibold" />
        </View>
        <View style={visualStyles.medCopy}>
          <Text style={visualStyles.medName}>Metformin 500 mg</Text>
          <Text style={visualStyles.medMeta}>08:00 AM · With meal</Text>
        </View>
        <View style={visualStyles.doneBadge}>
          <AppIcon name="check" size={13} color={Palette.white} weight="bold" />
        </View>
      </View>

      {/* Card 2 — mint tint (mirrors reference Candesartan card) */}
      <View style={[visualStyles.medCard, { backgroundColor: Palette.white }]}>
        <View style={[visualStyles.medIconBox, { backgroundColor: Palette.emerald100 }]}>
          <AppIcon name="pill" size={20} color={Palette.emerald600} weight="semibold" />
        </View>
        <View style={visualStyles.medCopy}>
          <Text style={visualStyles.medName}>Vitamin D3 2000 IU</Text>
          <Text style={visualStyles.medMeta}>01:30 PM · After lunch</Text>
        </View>
        <View style={visualStyles.miniSwitchOn}>
          <View style={visualStyles.miniSwitchThumbOn} />
        </View>
      </View>

      {/* Floating subtle photo thumbnail accent */}
      <View style={visualStyles.floatingCupBadge}>
        <Image
          source={require('@/assets/images/welcome-hand-cup.png')}
          style={visualStyles.cupThumb}
          resizeMode="cover"
        />
        <Text style={visualStyles.cupCaption}>Refill alert ready</Text>
      </View>
    </View>
  );
}

function RemindersPreviewVisual() {
  const days = [
    { num: '04', label: 'Sun', active: false },
    { num: '05', label: 'Mon', active: true },
    { num: '06', label: 'Tue', active: false },
    { num: '07', label: 'Wed', active: false },
    { num: '08', label: 'Thu', active: false },
  ];

  return (
    <View style={visualStyles.stack}>
      {/* Day selector pill row matching reference center phone */}
      <View style={visualStyles.daysRow}>
        {days.map((day) => (
          <View
            key={day.num}
            style={[visualStyles.dayPill, day.active && visualStyles.dayPillActive]}>
            <Text style={[visualStyles.dayNum, day.active && visualStyles.dayNumActive]}>
              {day.num}
            </Text>
            <Text style={[visualStyles.dayLabel, day.active && visualStyles.dayLabelActive]}>
              {day.label}
            </Text>
          </View>
        ))}
      </View>

      {/* Featured alert card */}
      <View style={visualStyles.alertHeroCard}>
        <View style={visualStyles.alertBellCircle}>
          <AppIcon name="bellFilled" size={22} color={Palette.white} weight="semibold" />
        </View>
        <View style={visualStyles.medCopy}>
          <Text style={visualStyles.alertEyebrow}>UPCOMING · 08:30 AM</Text>
          <Text style={visualStyles.alertTitle}>Lisinopril 10 mg</Text>
          <Text style={visualStyles.medMeta}>Before breakfast · Daily</Text>
        </View>
      </View>

      {/* Time slots */}
      <View style={visualStyles.slotRow}>
        <View style={[visualStyles.slotChip, visualStyles.slotChipActive]}>
          <AppIcon name="sun" size={14} color={Palette.white} />
          <Text style={visualStyles.slotChipTextActive}>Morning</Text>
        </View>
        <View style={visualStyles.slotChip}>
          <AppIcon name="clock" size={14} color={Colors.primaryDark} />
          <Text style={visualStyles.slotChipText}>Noon</Text>
        </View>
        <View style={visualStyles.slotChip}>
          <AppIcon name="moon" size={14} color={Colors.primaryDark} />
          <Text style={visualStyles.slotChipText}>Night</Text>
        </View>
      </View>
    </View>
  );
}

function HealthPreviewVisual() {
  return (
    <View style={visualStyles.stack}>
      <View style={visualStyles.vitalsPair}>
        <View style={visualStyles.vitalCard}>
          <View style={[visualStyles.medIconBoxSm, { backgroundColor: Palette.sky100 }]}>
            <AppIcon name="bloodPressure" size={16} color={Palette.sky600} weight="semibold" />
          </View>
          <Text style={visualStyles.vitalLabel}>Blood Pressure</Text>
          <Text style={visualStyles.vitalVal}>118/76</Text>
          <View style={visualStyles.miniBars}>
            {[16, 22, 18, 25, 21, 28].map((h, i) => (
              <View
                key={i}
                style={[
                  visualStyles.miniBar,
                  { height: h, backgroundColor: i === 5 ? Palette.sky500 : Palette.sky100 },
                ]}
              />
            ))}
          </View>
        </View>

        <View style={visualStyles.vitalCard}>
          <View style={[visualStyles.medIconBoxSm, { backgroundColor: Palette.rose100 }]}>
            <AppIcon name="pulse" size={16} color={Palette.rose600} weight="semibold" />
          </View>
          <Text style={visualStyles.vitalLabel}>Heart Rate</Text>
          <Text style={visualStyles.vitalVal}>72 bpm</Text>
          <View style={visualStyles.miniBars}>
            {[18, 15, 24, 20, 17, 22].map((h, i) => (
              <View
                key={i}
                style={[
                  visualStyles.miniBar,
                  { height: h, backgroundColor: i === 5 ? Palette.rose500 : Palette.rose100 },
                ]}
              />
            ))}
          </View>
        </View>
      </View>

      {/* Doctor visit floating card */}
      <View style={[visualStyles.medCard, { backgroundColor: Palette.white }]}>
        <View style={[visualStyles.medIconBox, { backgroundColor: Palette.teal50 }]}>
          <AppIcon name="doctor" size={20} color={Colors.primaryDark} weight="semibold" />
        </View>
        <View style={visualStyles.medCopy}>
          <Text style={visualStyles.medName}>Dr. Kavita Rao</Text>
          <Text style={visualStyles.medMeta}>Wed, Dec 30 · 10:30 AM</Text>
        </View>
        <View style={visualStyles.confirmedPill}>
          <Text style={visualStyles.confirmedText}>Confirmed</Text>
        </View>
      </View>
    </View>
  );
}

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
      router.replace('/(auth)/welcome');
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

  const renderVisual = (id: OnboardingSlide['id']) => {
    if (id === 'medicines') return <MedicinesPreviewVisual />;
    if (id === 'reminders') return <RemindersPreviewVisual />;
    return <HealthPreviewVisual />;
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar style="dark" />

      {/* Subtle ambient background ring matching Splash & Welcome screens */}
      <View pointerEvents="none" style={styles.bgDecorLayer}>
        <View style={styles.bgRing} />
      </View>

      <View style={[styles.shell, { width: slideWidth }]}>
        {/* Top brand bar */}
        <View style={styles.topBar}>
          <View style={styles.brandInline}>
            <View style={styles.logoClip}>
              <Image
                source={require('@/assets/images/meditrack-logo.png')}
                style={styles.logoImg}
                resizeMode="cover"
              />
            </View>
            <Text style={styles.brandText}>
              Medi<Text style={styles.brandAccent}>Track</Text>
            </Text>
          </View>

          {!isLastSlide ? (
            <Pressable
              onPress={handleSkip}
              hitSlop={10}
              accessibilityRole="button"
              style={({ pressed }) => [styles.skipPill, pressed && styles.pressed]}>
              <Text style={styles.skipText}>Skip</Text>
            </Pressable>
          ) : (
            <Text style={styles.stepIndicator}>03 / 03</Text>
          )}
        </View>

        {/* Swipeable feature preview slides */}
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
              <View style={[styles.stageCard, { backgroundColor: item.stageBg }]}>
                <View style={styles.stageCircleTop} />
                <View style={styles.stageCircleBottom} />
                {renderVisual(item.id)}
              </View>

              <View style={styles.copyBlock}>
                <View style={styles.tagPill}>
                  <View style={[styles.tagDot, { backgroundColor: item.accentColor }]} />
                  <Text style={styles.tagText}>
                    {item.step} · {item.tag}
                  </Text>
                </View>

                <Text style={[styles.title, isSmallPhone && styles.titleSmall]}>
                  {item.title}
                </Text>
                <Text style={styles.description}>{item.description}</Text>
              </View>
            </View>
          )}
        />

        {/* Pagination dots + pill CTA footer */}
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

          <Pressable
            onPress={handleNext}
            accessibilityRole="button"
            accessibilityLabel={isLastSlide ? 'Get Started' : 'Continue'}
            style={({ pressed }) => [styles.primaryPillBtn, pressed && styles.pressed]}>
            <Text style={styles.primaryPillText}>
              {isLastSlide ? 'Get Started' : 'Continue'}
            </Text>
            <View style={styles.btnArrowCircle}>
              <AppIcon name="arrowRight" size={16} color={Colors.primaryDark} weight="bold" />
            </View>
          </Pressable>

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

const visualStyles = StyleSheet.create({
  stack: {
    width: '100%',
    gap: 11,
  },
  topPillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  darkChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.primaryDark,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
  },
  darkChipText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Palette.white,
  },
  softWhiteChip: {
    backgroundColor: 'rgba(255,255,255,0.88)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  softWhiteChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: Palette.emerald600,
  },
  medCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 11,
    ...Shadows.card,
  },
  medIconBox: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  medIconBoxSm: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  medCopy: {
    flex: 1,
    gap: 2,
  },
  medName: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  medMeta: {
    fontSize: 11.5,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  doneBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Palette.emerald500,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniSwitchOn: {
    width: 38,
    height: 22,
    borderRadius: 11,
    backgroundColor: Palette.emerald500,
    padding: 2,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  miniSwitchThumbOn: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Palette.white,
  },
  floatingCupBadge: {
    alignSelf: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Palette.white,
    paddingLeft: 5,
    paddingRight: 12,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    marginTop: 2,
    ...Shadows.card,
  },
  cupThumb: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Palette.teal50,
  },
  cupCaption: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 4,
  },
  dayPill: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  dayPillActive: {
    backgroundColor: Colors.primaryDark,
    ...Shadows.elevated,
  },
  dayNum: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  dayNumActive: {
    color: Palette.white,
  },
  dayLabel: {
    fontSize: 10.5,
    fontWeight: '600',
    color: Colors.textMuted,
    marginTop: 2,
  },
  dayLabelActive: {
    color: 'rgba(255,255,255,0.82)',
  },
  alertHeroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Palette.white,
    borderRadius: 20,
    padding: 14,
    ...Shadows.elevated,
  },
  alertBellCircle: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: Colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertEyebrow: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: Palette.sky600,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  slotRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 2,
  },
  slotChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.86)',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: Radii.pill,
  },
  slotChipActive: {
    backgroundColor: Colors.primary,
  },
  slotChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
  slotChipTextActive: {
    fontSize: 12,
    fontWeight: '700',
    color: Palette.white,
  },
  vitalsPair: {
    flexDirection: 'row',
    gap: 10,
  },
  vitalCard: {
    flex: 1,
    backgroundColor: Palette.white,
    borderRadius: 18,
    padding: 12,
    gap: 4,
    ...Shadows.card,
  },
  vitalLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textMuted,
    marginTop: 2,
  },
  vitalVal: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.4,
    color: Colors.primaryDark,
  },
  miniBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
    height: 30,
    marginTop: 4,
  },
  miniBar: {
    flex: 1,
    borderRadius: 4,
  },
  confirmedPill: {
    backgroundColor: Palette.emerald100,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  confirmedText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Palette.emerald600,
  },
});

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F3FC',
    alignItems: 'center',
    overflow: 'hidden',
  },
  bgDecorLayer: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
  },
  bgRing: {
    position: 'absolute',
    width: 440,
    height: 440,
    borderRadius: 220,
    borderWidth: 58,
    borderColor: 'rgba(214, 221, 244, 0.34)',
    top: -120,
  },
  shell: {
    flex: 1,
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
  logoClip: {
    width: 34,
    height: 34,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: Palette.teal50,
  },
  logoImg: {
    width: 36,
    height: 36,
  },
  brandText: {
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.4,
    color: Colors.primaryDark,
  },
  brandAccent: {
    color: Colors.primaryLight,
  },
  skipPill: {
    backgroundColor: Palette.white,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Shadows.card,
  },
  skipText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  stepIndicator: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 0.6,
  },
  slide: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    justifyContent: 'center',
  },
  stageCard: {
    borderRadius: 30,
    paddingHorizontal: Spacing.base + 2,
    paddingVertical: Spacing.xl + 4,
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.75)',
    marginBottom: Spacing.xl,
    minHeight: 274,
    ...Shadows.card,
  },
  stageCircleTop: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: 'rgba(255,255,255,0.45)',
    top: -70,
    right: -50,
  },
  stageCircleBottom: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.38)',
    bottom: -45,
    left: -35,
  },
  copyBlock: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xs,
  },
  tagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Palette.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    marginBottom: Spacing.md,
  },
  tagDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryDark,
    letterSpacing: 0.2,
  },
  title: {
    fontSize: 28,
    lineHeight: 35,
    fontWeight: '800',
    letterSpacing: -0.6,
    color: Colors.primaryDark,
    textAlign: 'center',
  },
  titleSmall: {
    fontSize: 24,
    lineHeight: 30,
  },
  description: {
    marginTop: Spacing.sm + 2,
    fontSize: 14.5,
    lineHeight: 22,
    color: Colors.textSecondary,
    textAlign: 'center',
    maxWidth: 320,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.lg + 2,
    paddingTop: Spacing.md,
    gap: Spacing.base,
    alignItems: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Palette.teal200,
  },
  dotActive: {
    width: 28,
    backgroundColor: Colors.primaryDark,
  },
  primaryPillBtn: {
    width: '100%',
    height: 54,
    borderRadius: Radii.pill,
    backgroundColor: Colors.primaryDark,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    position: 'relative',
    ...Shadows.elevated,
  },
  primaryPillText: {
    fontSize: 16,
    fontWeight: '700',
    color: Palette.white,
    letterSpacing: -0.1,
  },
  btnArrowCircle: {
    position: 'absolute',
    right: 8,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signInRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  signInPrompt: {
    fontSize: 13.5,
    color: Colors.textSecondary,
  },
  signInLink: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
});
