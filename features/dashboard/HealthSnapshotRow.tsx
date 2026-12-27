import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppIcon, Card } from '@/components/ui';
import type { AppIconName } from '@/constants/icons';
import { Colors, Radii, Spacing } from '@/constants/theme';
import type { VitalRecord, VitalType } from '@/types';

const VITAL_STYLE: Record<VitalType, { icon: AppIconName; accent: string; soft: string }> = {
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

interface HealthSnapshotRowProps {
  vitals: VitalRecord[];
  onPressVital: () => void;
}

export function HealthSnapshotRow({ vitals, onPressVital }: HealthSnapshotRowProps) {
  return (
    <View style={styles.grid}>
      {vitals.map((vital) => {
        const theme = VITAL_STYLE[vital.type];
        return (
          <View key={vital.id} style={styles.cell}>
            <Card padding="sm" onPress={onPressVital} style={styles.card}>
              <View style={styles.topRow}>
                <View style={[styles.iconBox, { backgroundColor: theme.soft }]}>
                  <AppIcon name={theme.icon} size={17} color={theme.accent} weight="semibold" />
                </View>
                <Text style={styles.trend}>{vital.trendLabel}</Text>
              </View>

              <Text style={styles.label} numberOfLines={1}>
                {vital.label}
              </Text>
              <View style={styles.valueRow}>
                <Text style={styles.value}>{vital.value}</Text>
                <Text style={styles.unit}>{vital.unit}</Text>
              </View>
            </Card>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.xs,
  },
  cell: {
    width: '50%',
    paddingHorizontal: Spacing.xs,
    marginBottom: Spacing.sm + 2,
  },
  card: {
    gap: 6,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: Radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trend: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.success,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  value: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
    color: Colors.text,
  },
  unit: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textMuted,
  },
});
