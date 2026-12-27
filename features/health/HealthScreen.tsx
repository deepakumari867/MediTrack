import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { Button, ScreenContainer, SectionHeader } from '@/components/ui';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { AppointmentCard } from '@/features/health/AppointmentCard';
import { LogVitalModal } from '@/features/health/LogVitalModal';
import { VitalMetricCard } from '@/features/health/VitalMetricCard';
import { useAppState } from '@/hooks/useAppState';
import type { VitalRecord, VitalType } from '@/types';

export function HealthScreen() {
  const { vitals, appointments, logVital } = useAppState();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState<VitalType>('blood_pressure');

  const openLogModal = (type: VitalType) => {
    setSelectedType(type);
    setModalVisible(true);
  };

  const handleVitalPress = (vital: VitalRecord) => {
    openLogModal(vital.type);
  };

  return (
    <ScreenContainer withBottomTabOffset>
      <StatusBar style="dark" />

      <View style={styles.headerRow}>
        <View style={styles.headerText}>
          <Text style={Typography.title}>Health Records</Text>
          <Text style={styles.subtitle}>Vitals summary & upcoming doctor visits</Text>
        </View>
        <Button
          title="Log"
          icon="plus"
          size="sm"
          onPress={() => openLogModal('blood_pressure')}
        />
      </View>

      <View style={styles.section}>
        <SectionHeader
          title="Key Vitals"
          subtitle="Tap any card to update your latest reading"
        />
        <View style={styles.grid}>
          {vitals.map((vital) => (
            <View key={vital.id} style={styles.cell}>
              <VitalMetricCard vital={vital} onPress={handleVitalPress} />
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader
          title="Upcoming Appointments"
          subtitle={`${appointments.length} scheduled consultations`}
        />
        {appointments.map((appointment) => (
          <AppointmentCard key={appointment.id} appointment={appointment} />
        ))}
      </View>

      <LogVitalModal
        visible={modalVisible}
        initialType={selectedType}
        onClose={() => setModalVisible(false)}
        onSave={logVital}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  headerText: {
    flex: 1,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 2,
  },
  section: {
    marginBottom: Spacing.xl,
  },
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
});
