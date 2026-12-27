import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppIcon, Badge, Card } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/constants/theme';
import type { DailyDose } from '@/types';
import { getDoseStatusMeta, getMealInstructionLabel } from '@/utils';

interface ScheduleItemCardProps {
  dose: DailyDose;
  onToggleTaken: (dose: DailyDose) => void;
}

export function ScheduleItemCard({ dose, onToggleTaken }: ScheduleItemCardProps) {
  const isTaken = dose.status === 'taken';
  const statusMeta = getDoseStatusMeta(dose.status);

  return (
    <Card
      padding="sm"
      style={[styles.card, isTaken && styles.cardTaken]}
      onPress={() => onToggleTaken(dose)}
      accessibilityLabel={`${dose.medicineName} at ${dose.scheduledTime}, status ${statusMeta.label}`}>
      <View style={styles.row}>
        {/* Interactive check circle */}
        <Pressable
          onPress={() => onToggleTaken(dose)}
          hitSlop={8}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: isTaken }}
          style={[styles.checkCircle, isTaken && styles.checkCircleDone]}>
          {isTaken ? (
            <AppIcon name="check" size={16} color={Colors.textOnPrimary} weight="bold" />
          ) : (
            <AppIcon name="pill" size={16} color={Colors.primary} />
          )}
        </Pressable>

        <View style={styles.details}>
          <Text style={[styles.name, isTaken && styles.nameTaken]} numberOfLines={1}>
            {dose.medicineName}
          </Text>
          <View style={styles.metaRow}>
            <Text style={styles.metaText}>{dose.dosage}</Text>
            <View style={styles.dotSep} />
            <Text style={styles.metaText}>{getMealInstructionLabel(dose.mealInstruction)}</Text>
          </View>
        </View>

        <View style={styles.rightCol}>
          <Text style={styles.timeText}>{dose.scheduledTime}</Text>
          <Badge label={statusMeta.label} variant={statusMeta.variant} showDot />
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.sm + 2,
  },
  cardTaken: {
    backgroundColor: Colors.surfaceMuted,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  checkCircle: {
    width: 38,
    height: 38,
    borderRadius: Radii.md,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleDone: {
    backgroundColor: Colors.successDot,
  },
  details: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
  },
  nameTaken: {
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  dotSep: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.border,
  },
  rightCol: {
    alignItems: 'flex-end',
    gap: 5,
  },
  timeText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
  },
});
