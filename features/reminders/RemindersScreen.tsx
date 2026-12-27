import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { AppIcon, Card, ScreenContainer } from '@/components/ui';
import type { AppIconName } from '@/constants/icons';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { ReminderCard } from '@/features/reminders/ReminderCard';
import { useAppState } from '@/hooks/useAppState';
import type { TimeSlot } from '@/types';
import { getTimeSlotLabel } from '@/utils';

const SLOT_ORDER: TimeSlot[] = ['morning', 'afternoon', 'evening', 'night'];

const SLOT_ICONS: Record<TimeSlot, AppIconName> = {
  morning: 'sun',
  afternoon: 'clock',
  evening: 'sun',
  night: 'moon',
};

export function RemindersScreen() {
  const { reminders, toggleReminder } = useAppState();

  const activeCount = useMemo(() => reminders.filter((r) => r.enabled).length, [reminders]);

  const grouped = useMemo(() => {
    return SLOT_ORDER.map((slot) => ({
      slot,
      items: reminders.filter((r) => r.timeSlot === slot),
    })).filter((group) => group.items.length > 0);
  }, [reminders]);

  return (
    <ScreenContainer withBottomTabOffset>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={Typography.title}>Reminders</Text>
        <Text style={styles.subtitle}>Manage your daily medication alerts</Text>
      </View>

      <Card variant="tinted" style={styles.summaryCard}>
        <View style={styles.summaryIcon}>
          <AppIcon name="bellFilled" size={22} color={Colors.primary} weight="semibold" />
        </View>
        <View style={styles.summaryContent}>
          <Text style={styles.summaryTitle}>
            {activeCount} of {reminders.length} reminders active
          </Text>
          <Text style={styles.summarySub}>
            Toggle any switch below to pause or resume local alerts.
          </Text>
        </View>
      </Card>

      {grouped.map((group) => (
        <View key={group.slot} style={styles.group}>
          <View style={styles.groupHeader}>
            <View style={styles.groupIcon}>
              <AppIcon name={SLOT_ICONS[group.slot]} size={15} color={Colors.primaryDark} />
            </View>
            <Text style={styles.groupTitle}>{getTimeSlotLabel(group.slot)}</Text>
            <Text style={styles.groupCount}>{group.items.length}</Text>
          </View>

          {group.items.map((reminder) => (
            <ReminderCard
              key={reminder.id}
              reminder={reminder}
              onToggle={toggleReminder}
            />
          ))}
        </View>
      ))}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.base,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 2,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  summaryIcon: {
    width: 46,
    height: 46,
    borderRadius: Radii.md,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryContent: {
    flex: 1,
    gap: 2,
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
  },
  summarySub: {
    fontSize: 12,
    lineHeight: 17,
    color: Colors.textSecondary,
  },
  group: {
    marginBottom: Spacing.lg,
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm + 2,
  },
  groupIcon: {
    width: 26,
    height: 26,
    borderRadius: Radii.xs,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
  },
  groupCount: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textMuted,
    backgroundColor: Colors.borderLight,
    paddingHorizontal: 7,
    paddingVertical: 1,
    borderRadius: Radii.pill,
  },
});
