import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppIcon } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/constants/theme';
import { formatReadableDate, getGreeting } from '@/utils';

interface GreetingHeaderProps {
  firstName: string;
  fullName: string;
  activeReminderCount: number;
  onNotificationPress: () => void;
  onProfilePress: () => void;
}

export function GreetingHeader({
  firstName,
  fullName,
  activeReminderCount,
  onNotificationPress,
  onProfilePress,
}: GreetingHeaderProps) {
  const initials = fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <Text style={styles.dateText}>{formatReadableDate()}</Text>
        <Text style={styles.greeting} numberOfLines={1}>
          {getGreeting()}, {firstName}
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={onNotificationPress}
          accessibilityRole="button"
          accessibilityLabel="View reminders"
          style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}>
          <AppIcon name="bell" size={20} color={Colors.text} />
          {activeReminderCount > 0 && <View style={styles.badgeDot} />}
        </Pressable>

        <Pressable
          onPress={onProfilePress}
          accessibilityRole="button"
          accessibilityLabel="Open profile"
          style={({ pressed }) => [styles.avatar, pressed && styles.pressed]}>
          <Text style={styles.avatarText}>{initials || 'MT'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  left: {
    flex: 1,
  },
  dateText: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  greeting: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '800',
    letterSpacing: -0.4,
    color: Colors.text,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: Radii.pill,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badgeDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.dangerDot,
    borderWidth: 1.5,
    borderColor: Colors.surface,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: Radii.pill,
    backgroundColor: Colors.primarySoft,
    borderWidth: 1.5,
    borderColor: Colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  pressed: {
    opacity: 0.78,
  },
});
