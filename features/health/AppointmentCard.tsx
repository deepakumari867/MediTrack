import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppIcon, Badge, Card } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/constants/theme';
import type { DoctorAppointment } from '@/types';

interface AppointmentCardProps {
  appointment: DoctorAppointment;
}

export function AppointmentCard({ appointment }: AppointmentCardProps) {
  const isConfirmed = appointment.status === 'confirmed';

  return (
    <Card style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.iconBox}>
          <AppIcon name="doctor" size={22} color={Colors.primary} weight="semibold" />
        </View>

        <View style={styles.info}>
          <Text style={styles.doctorName}>{appointment.doctorName}</Text>
          <Text style={styles.specialty}>
            {appointment.specialty} · {appointment.clinic}
          </Text>
        </View>

        <Badge
          label={isConfirmed ? 'Confirmed' : 'Pending'}
          variant={isConfirmed ? 'success' : 'warning'}
          showDot
        />
      </View>

      <View style={styles.metaRow}>
        <View style={styles.metaTag}>
          <AppIcon name="calendar" size={14} color={Colors.primary} />
          <Text style={styles.metaText}>
            {appointment.dateLabel}, {appointment.timeLabel}
          </Text>
        </View>

        <Badge
          label={appointment.type === 'video' ? 'Video visit' : 'In-person'}
          variant="primary"
        />
      </View>

      {appointment.notes ? (
        <Text style={styles.notes}>Note: {appointment.notes}</Text>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: Radii.md,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  doctorName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
  },
  specialty: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  metaTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.background,
    borderRadius: Radii.sm,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 6,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  notes: {
    fontSize: 12,
    lineHeight: 17,
    color: Colors.textMuted,
    paddingTop: Spacing.xs,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
});
