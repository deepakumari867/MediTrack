import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { ProgressRing } from '@/components/ui';
import { Colors, Palette, Radii, Shadows, Spacing } from '@/constants/theme';
import type { DoseProgressSummary } from '@/utils';

interface DoseProgressCardProps {
  summary: DoseProgressSummary;
}

export function DoseProgressCard({ summary }: DoseProgressCardProps) {
  const headline =
    summary.total === 0
      ? 'No doses scheduled'
      : summary.taken === summary.total
        ? 'All doses completed!'
        : `${summary.taken} of ${summary.total} doses taken`;

  const subline =
    summary.taken === summary.total && summary.total > 0
      ? 'Great consistency today. Keep it up!'
      : `${summary.upcoming} remaining on your schedule today.`;

  return (
    <View style={styles.card}>
      <View style={styles.circleDecor} />

      <View style={styles.topRow}>
        <View style={styles.textBlock}>
          <Text style={styles.eyebrow}>TODAY&apos;S PROGRESS</Text>
          <Text style={styles.headline}>{headline}</Text>
          <Text style={styles.subline}>{subline}</Text>
        </View>

        <ProgressRing
          percentage={summary.percentage}
          size={84}
          strokeWidth={8}
          activeColor={Palette.white}
          trackColor="rgba(255,255,255,0.24)"
          label="done"
        />
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{summary.taken}</Text>
          <Text style={styles.statLabel}>Taken</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{summary.upcoming}</Text>
          <Text style={styles.statLabel}>Upcoming</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{summary.missed + summary.skipped}</Text>
          <Text style={styles.statLabel}>Missed/Skip</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.primary,
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    overflow: 'hidden',
    marginBottom: Spacing.base,
    ...Shadows.elevated,
  },
  circleDecor: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: Palette.teal500,
    opacity: 0.35,
    top: -70,
    right: -50,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  textBlock: {
    flex: 1,
    gap: 4,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: 'rgba(255,255,255,0.78)',
  },
  headline: {
    fontSize: 21,
    lineHeight: 27,
    fontWeight: '800',
    letterSpacing: -0.3,
    color: Palette.white,
  },
  subline: {
    fontSize: 13,
    lineHeight: 19,
    color: 'rgba(255,255,255,0.86)',
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.lg,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: Radii.md,
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.sm,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 17,
    fontWeight: '800',
    color: Palette.white,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.8)',
    marginTop: 1,
  },
  divider: {
    width: 1,
    height: 26,
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
});
