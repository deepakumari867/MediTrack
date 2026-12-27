import React from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';

import { ScreenContainer, SectionHeader } from '@/components/ui';
import { Colors, Spacing } from '@/constants/theme';
import { DoseProgressCard } from '@/features/dashboard/DoseProgressCard';
import { GreetingHeader } from '@/features/dashboard/GreetingHeader';
import { HealthSnapshotRow } from '@/features/dashboard/HealthSnapshotRow';
import { ScheduleItemCard } from '@/features/dashboard/ScheduleItemCard';
import { UpcomingReminderBanner } from '@/features/dashboard/UpcomingReminderBanner';
import { useAppState } from '@/hooks/useAppState';
import type { DailyDose } from '@/types';
import { calculateDoseProgress } from '@/utils';

export function DashboardScreen() {
  const { user, todayDoses, reminders, vitals, updateDoseStatus } = useAppState();

  const progress = calculateDoseProgress(todayDoses);
  const nextUpcoming = todayDoses.find((dose) => dose.status === 'upcoming');
  const activeReminderCount = reminders.filter((r) => r.enabled).length;

  const handleToggleDose = (dose: DailyDose) => {
    updateDoseStatus(dose.id, dose.status === 'taken' ? 'upcoming' : 'taken');
  };

  return (
    <ScreenContainer withBottomTabOffset>
      <StatusBar style="dark" />

      <GreetingHeader
        firstName={user.firstName}
        fullName={user.fullName}
        activeReminderCount={activeReminderCount}
        onNotificationPress={() => router.navigate('/(tabs)/reminders')}
        onProfilePress={() => router.navigate('/(tabs)/profile')}
      />

      <DoseProgressCard summary={progress} />

      {nextUpcoming ? (
        <UpcomingReminderBanner
          dose={nextUpcoming}
          onMarkTaken={(id) => updateDoseStatus(id, 'taken')}
        />
      ) : null}

      <View style={styles.section}>
        <SectionHeader
          title="Today's Schedule"
          subtitle="Tap a medicine to log your dose"
          actionLabel="All medicines"
          onActionPress={() => router.navigate('/(tabs)/medicines')}
        />
        {todayDoses.slice(0, 4).map((dose) => (
          <ScheduleItemCard key={dose.id} dose={dose} onToggleTaken={handleToggleDose} />
        ))}
      </View>

      <View style={styles.section}>
        <SectionHeader
          title="Health Summary"
          subtitle="Your latest recorded vitals"
          actionLabel="View records"
          onActionPress={() => router.navigate('/(tabs)/health')}
        />
        <HealthSnapshotRow
          vitals={vitals}
          onPressVital={() => router.navigate('/(tabs)/health')}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: Spacing.xl,
  },
});
