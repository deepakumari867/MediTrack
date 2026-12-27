import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppIcon, Badge, Card } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/constants/theme';
import type { UserProfile } from '@/types';

interface EmergencyCardProps {
  user: UserProfile;
}

export function EmergencyCard({ user }: EmergencyCardProps) {
  return (
    <Card variant="tinted" style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconBox}>
          <AppIcon name="hospital" size={20} color={Colors.primary} weight="semibold" />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>Medical Profile</Text>
          <Text style={styles.subtitle}>Primary care & emergency info</Text>
        </View>
        <Badge label={`Blood ${user.bloodGroup}`} variant="primary" size="md" />
      </View>

      <View style={styles.infoGrid}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Primary doctor</Text>
          <Text style={styles.value}>{user.primaryPhysician}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Emergency contact</Text>
          <Text style={styles.value}>
            {user.emergencyContact.name} ({user.emergencyContact.relation})
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Phone</Text>
          <Text style={styles.value}>{user.emergencyContact.phone}</Text>
        </View>
      </View>

      <View style={styles.allergiesRow}>
        <Text style={styles.label}>Allergies</Text>
        <View style={styles.allergyTags}>
          {user.allergies.map((item) => (
            <Badge key={item} label={item} variant="danger" />
          ))}
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: Radii.md,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  infoGrid: {
    gap: Spacing.sm,
    paddingTop: Spacing.xs,
    borderTopWidth: 1,
    borderTopColor: Colors.primaryBorder,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  value: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'right',
    flexShrink: 1,
  },
  allergiesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  allergyTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
    justifyContent: 'flex-end',
  },
});
