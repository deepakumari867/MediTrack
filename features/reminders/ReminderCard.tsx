import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppIcon, Badge, Card, ToggleSwitch } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/constants/theme';
import type { MedicineReminder } from '@/types';
import { getMealInstructionLabel } from '@/utils';

interface ReminderCardProps {
  reminder: MedicineReminder;
  onToggle: (id: string) => void;
}

export function ReminderCard({ reminder, onToggle }: ReminderCardProps) {
  return (
    <Card style={[styles.card, !reminder.enabled && styles.cardPaused]}>
      <View style={styles.topRow}>
        <View style={styles.timeBlock}>
          <Text style={[styles.timeText, !reminder.enabled && styles.textMuted]}>
            {reminder.time}
          </Text>
          <Text style={styles.repeatText}>{reminder.repeat}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.details}>
          <Text
            style={[styles.medName, !reminder.enabled && styles.textMuted]}
            numberOfLines={1}>
            {reminder.medicineName}
          </Text>
          <Text style={styles.meta}>
            {reminder.dosage} · {getMealInstructionLabel(reminder.mealInstruction)}
          </Text>
        </View>

        <ToggleSwitch
          value={reminder.enabled}
          onValueChange={() => onToggle(reminder.id)}
          accessibilityLabel={`Toggle reminder for ${reminder.medicineName}`}
        />
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.soundTag}>
          <AppIcon
            name={reminder.enabled ? 'bellFilled' : 'bellOff'}
            size={13}
            color={reminder.enabled ? Colors.primary : Colors.textMuted}
          />
          <Text style={styles.soundText}>
            {reminder.enabled ? `${reminder.soundLabel} · Snooze ${reminder.snoozeMinutes}m` : 'Alerts muted'}
          </Text>
        </View>

        <Badge
          label={reminder.enabled ? reminder.nextTriggerLabel : 'Paused'}
          variant={reminder.enabled ? 'info' : 'neutral'}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.sm + 2,
    gap: Spacing.md,
  },
  cardPaused: {
    backgroundColor: Colors.surfaceMuted,
    opacity: 0.85,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  timeBlock: {
    minWidth: 74,
  },
  timeText: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  repeatText: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textMuted,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 34,
    backgroundColor: Colors.border,
  },
  details: {
    flex: 1,
    gap: 2,
  },
  medName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
  },
  meta: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  textMuted: {
    color: Colors.textMuted,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  soundTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.background,
    borderRadius: Radii.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    flexShrink: 1,
  },
  soundText: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
});
