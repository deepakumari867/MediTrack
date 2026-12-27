import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppIcon, Button, Card } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/constants/theme';
import type { DailyDose } from '@/types';
import { getMealInstructionLabel } from '@/utils';

interface UpcomingReminderBannerProps {
  dose: DailyDose;
  onMarkTaken: (doseId: string) => void;
}

export function UpcomingReminderBanner({ dose, onMarkTaken }: UpcomingReminderBannerProps) {
  return (
    <Card variant="tinted" style={styles.card}>
      <View style={styles.row}>
        <View style={styles.iconCircle}>
          <AppIcon name="alarm" size={21} color={Colors.primary} weight="semibold" />
        </View>

        <View style={styles.content}>
          <Text style={styles.eyebrow}>NEXT REMINDER · {dose.scheduledTime}</Text>
          <Text style={styles.title} numberOfLines={1}>
            {dose.medicineName} ({dose.dosage})
          </Text>
          <Text style={styles.meta}>{getMealInstructionLabel(dose.mealInstruction)}</Text>
        </View>
      </View>

      <Button
        title="Mark as Taken"
        onPress={() => onMarkTaken(dose.id)}
        size="sm"
        icon="check"
        style={styles.button}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: Radii.md,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    gap: 2,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
    color: Colors.primaryDark,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  meta: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  button: {
    alignSelf: 'flex-start',
  },
});
