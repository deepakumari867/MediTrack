import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppIcon, Badge, Card } from '@/components/ui';
import type { AppIconName } from '@/constants/icons';
import { Colors, Radii, Spacing } from '@/constants/theme';
import { MiniTrendBars } from '@/features/health/MiniTrendBars';
import type { VitalRecord, VitalType } from '@/types';
import { getVitalStatusMeta } from '@/utils';

const VITAL_META: Record<VitalType, { icon: AppIconName; accent: string; soft: string }> = {
  blood_pressure: {
    icon: 'bloodPressure',
    accent: Colors.vital.bloodPressure.accent,
    soft: Colors.vital.bloodPressure.soft,
  },
  heart_rate: {
    icon: 'pulse',
    accent: Colors.vital.heartRate.accent,
    soft: Colors.vital.heartRate.soft,
  },
  blood_glucose: {
    icon: 'glucose',
    accent: Colors.vital.glucose.accent,
    soft: Colors.vital.glucose.soft,
  },
  weight: {
    icon: 'weight',
    accent: Colors.vital.weight.accent,
    soft: Colors.vital.weight.soft,
  },
};

interface VitalMetricCardProps {
  vital: VitalRecord;
  onPress: (vital: VitalRecord) => void;
}

export function VitalMetricCard({ vital, onPress }: VitalMetricCardProps) {
  const visual = VITAL_META[vital.type];
  const statusMeta = getVitalStatusMeta(vital.status);

  return (
    <Card style={styles.card} onPress={() => onPress(vital)}>
      <View style={styles.topRow}>
        <View style={[styles.iconBox, { backgroundColor: visual.soft }]}>
          <AppIcon name={visual.icon} size={20} color={visual.accent} weight="semibold" />
        </View>
        <Badge label={statusMeta.label} variant={statusMeta.variant} />
      </View>

      <Text style={styles.label}>{vital.label}</Text>

      <View style={styles.valueRow}>
        <Text style={styles.value}>{vital.value}</Text>
        <Text style={styles.unit}>{vital.unit}</Text>
      </View>

      <MiniTrendBars values={vital.history} color={visual.accent} softColor={visual.soft} />

      <View style={styles.footer}>
        <Text style={styles.range}>{vital.normalRange}</Text>
        <Text style={styles.time}>{vital.measuredAt}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 6,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 5,
  },
  value: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
    color: Colors.text,
  },
  unit: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  footer: {
    marginTop: Spacing.xs,
    gap: 2,
  },
  range: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  time: {
    fontSize: 11,
    color: Colors.textMuted,
  },
});
