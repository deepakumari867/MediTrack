import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';

import { Button, Card, ScreenContainer, SectionHeader } from '@/components/ui';
import { Colors, Palette, Radii, Spacing, Typography } from '@/constants/theme';
import { EmergencyCard } from '@/features/profile/EmergencyCard';
import { SettingRow } from '@/features/profile/SettingRow';
import { useAppState } from '@/hooks/useAppState';

export function ProfileScreen() {
  const { user, preferences, updatePreference, logout } = useAppState();

  const initials = user.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  const handleInfoPress = (title: string) => {
    Alert.alert(title, 'This setting will be connected to cloud sync in the next phase.');
  };

  const handleSignOut = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  return (
    <ScreenContainer withBottomTabOffset>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={Typography.title}>Profile</Text>
        <Text style={styles.subtitle}>Personal details, care info & settings</Text>
      </View>

      {/* Personal details hero card */}
      <Card style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials || 'MT'}</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.fullName}>{user.fullName}</Text>
          <Text style={styles.email}>{user.email}</Text>
          <Text style={styles.memberSince}>
            DOB {user.dateOfBirth} · Member since {user.memberSince}
          </Text>
        </View>
      </Card>

      <EmergencyCard user={user} />

      <View style={styles.section}>
        <SectionHeader title="Notifications & Alerts" />
        <Card padding="none">
          <SettingRow
            icon="bellFilled"
            title="Dose reminders"
            subtitle="Timely nudges for scheduled medicines"
            toggleValue={preferences.doseReminders}
            onToggleChange={(v) => updatePreference('doseReminders', v)}
          />
          <SettingRow
            icon="pill"
            iconBg={Colors.warningSoft}
            iconColor={Colors.warning}
            title="Refill alerts"
            subtitle="Notify when stock drops below threshold"
            toggleValue={preferences.refillAlerts}
            onToggleChange={(v) => updatePreference('refillAlerts', v)}
          />
          <SettingRow
            icon="calendar"
            iconBg={Colors.infoSoft}
            iconColor={Colors.info}
            title="Appointment alerts"
            subtitle="Reminders 24 hours before doctor visits"
            toggleValue={preferences.appointmentAlerts}
            onToggleChange={(v) => updatePreference('appointmentAlerts', v)}
          />
          <SettingRow
            icon="moon"
            iconBg={Palette.violet100}
            iconColor={Palette.violet600}
            title="Quiet hours"
            subtitle="Silence non-critical alerts 10 PM – 7 AM"
            toggleValue={preferences.quietHoursEnabled}
            onToggleChange={(v) => updatePreference('quietHoursEnabled', v)}
            showDivider={false}
          />
        </Card>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Account & Support" />
        <Card padding="none">
          <SettingRow
            icon="profile"
            title="Edit personal details"
            subtitle="Name, phone, and emergency contact"
            onPress={() => handleInfoPress('Edit personal details')}
          />
          <SettingRow
            icon="shield"
            iconBg={Colors.successSoft}
            iconColor={Colors.success}
            title="Privacy & data"
            subtitle="Local preview mode active"
            onPress={() => handleInfoPress('Privacy & data')}
          />
          <SettingRow
            icon="help"
            iconBg={Colors.neutralSoft}
            iconColor={Colors.neutral}
            title="Help & FAQ"
            subtitle="Guides for reminders and vitals"
            onPress={() => handleInfoPress('Help & FAQ')}
            showDivider={false}
          />
        </Card>
      </View>

      <Button
        title="Sign Out"
        variant="outline"
        icon="logout"
        fullWidth
        onPress={handleSignOut}
        style={styles.signOutBtn}
      />

      <Text style={styles.version}>MediTrack v1.0.0 · Frontend Foundation</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.base,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 2,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.base,
    marginBottom: Spacing.base,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: Radii.xl,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textOnPrimary,
  },
  profileInfo: {
    flex: 1,
    gap: 2,
  },
  fullName: {
    fontSize: 19,
    fontWeight: '800',
    color: Colors.text,
  },
  email: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  memberSince: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  signOutBtn: {
    marginTop: Spacing.xs,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: Colors.textSubtle,
    marginTop: Spacing.base,
  },
});
