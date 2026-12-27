import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppIcon, Badge, Card, ProgressBar } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/constants/theme';
import type { Medicine } from '@/types';
import {
  getDoseStatusMeta,
  getMealInstructionLabel,
  getMedicineCategoryLabel,
  getMedicineFormLabel,
  isLowStock,
} from '@/utils';

interface MedicineCardProps {
  medicine: Medicine;
  onMarkTaken: (medicine: Medicine) => void;
}

export function MedicineCard({ medicine, onMarkTaken }: MedicineCardProps) {
  const statusMeta = getDoseStatusMeta(medicine.todayDoseStatus);
  const lowStock = isLowStock(medicine);
  const stockPercent = Math.min(100, Math.round((medicine.stockRemaining / 30) * 100));

  return (
    <Card style={styles.card}>
      <View style={styles.headerRow}>
        <View style={[styles.iconContainer, { backgroundColor: `${medicine.accentColor}18` }]}>
          <AppIcon name="pillFilled" size={22} color={medicine.accentColor} weight="semibold" />
        </View>

        <View style={styles.titleBlock}>
          <Text style={styles.name} numberOfLines={1}>
            {medicine.name}
          </Text>
          <Text style={styles.subtitle}>
            {medicine.dosage} · {getMedicineFormLabel(medicine.form)} ·{' '}
            {getMedicineCategoryLabel(medicine.category)}
          </Text>
        </View>

        <Badge label={statusMeta.label} variant={statusMeta.variant} showDot />
      </View>

      {/* Timing & meal tags */}
      <View style={styles.tagsRow}>
        <View style={styles.infoTag}>
          <AppIcon name="clock" size={14} color={Colors.primary} />
          <Text style={styles.infoTagText}>{medicine.times.join(', ')}</Text>
        </View>

        <View style={styles.infoTag}>
          <AppIcon name="food" size={14} color={Colors.textMuted} />
          <Text style={styles.infoTagText}>{getMealInstructionLabel(medicine.mealInstruction)}</Text>
        </View>
      </View>

      {/* Stock bar + quick action */}
      <View style={styles.footerRow}>
        <View style={styles.stockBlock}>
          <View style={styles.stockHeader}>
            <Text style={styles.stockLabel}>
              {medicine.stockRemaining} left
            </Text>
            {lowStock ? <Badge label="Refill soon" variant="danger" /> : null}
          </View>
          <ProgressBar
            progress={stockPercent}
            height={5}
            fillColor={lowStock ? Colors.dangerDot : Colors.primary}
            trackColor={lowStock ? Colors.dangerSoft : Colors.primarySoft}
          />
        </View>

        <Pressable
          onPress={() => onMarkTaken(medicine)}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.actionBtn,
            medicine.todayDoseStatus === 'taken' && styles.actionBtnDone,
            pressed && styles.pressed,
          ]}>
          <AppIcon
            name={medicine.todayDoseStatus === 'taken' ? 'checkCircle' : 'check'}
            size={15}
            color={medicine.todayDoseStatus === 'taken' ? Colors.success : Colors.textOnPrimary}
            weight="semibold"
          />
          <Text
            style={[
              styles.actionText,
              medicine.todayDoseStatus === 'taken' && styles.actionTextDone,
            ]}>
            {medicine.todayDoseStatus === 'taken' ? 'Taken' : 'Mark taken'}
          </Text>
        </Pressable>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  infoTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.background,
    borderRadius: Radii.sm,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 6,
  },
  infoTagText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingTop: Spacing.xs,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  stockBlock: {
    flex: 1,
    gap: 6,
  },
  stockHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  stockLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderRadius: Radii.sm,
  },
  actionBtnDone: {
    backgroundColor: Colors.successSoft,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textOnPrimary,
  },
  actionTextDone: {
    color: Colors.success,
  },
  pressed: {
    opacity: 0.8,
  },
});
