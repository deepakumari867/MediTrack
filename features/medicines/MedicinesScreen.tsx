import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { AppIcon, Button, Card, InputField, ScreenContainer } from '@/components/ui';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { AddMedicineModal } from '@/features/medicines/AddMedicineModal';
import { MedicineCard } from '@/features/medicines/MedicineCard';
import { useAppState } from '@/hooks/useAppState';
import type { Medicine, MedicineCategory } from '@/types';

type FilterOption = 'all' | MedicineCategory;

const FILTER_OPTIONS: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'prescription', label: 'Prescription' },
  { value: 'vitamin', label: 'Vitamins' },
  { value: 'supplement', label: 'Supplements' },
];

export function MedicinesScreen() {
  const { medicines, todayDoses, updateDoseStatus, addMedicine } = useAppState();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('all');
  const [modalVisible, setModalVisible] = useState(false);

  const filteredMedicines = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return medicines.filter((med) => {
      const matchesFilter = selectedFilter === 'all' || med.category === selectedFilter;
      const matchesQuery =
        !query ||
        med.name.toLowerCase().includes(query) ||
        (med.genericName?.toLowerCase().includes(query) ?? false);
      return matchesFilter && matchesQuery;
    });
  }, [medicines, searchQuery, selectedFilter]);

  const handleMarkTaken = (medicine: Medicine) => {
    const matchingDose = todayDoses.find((d) => d.medicineId === medicine.id);
    if (!matchingDose) return;
    const nextStatus = medicine.todayDoseStatus === 'taken' ? 'upcoming' : 'taken';
    updateDoseStatus(matchingDose.id, nextStatus);
  };

  const activeCount = medicines.filter((m) => m.status === 'active').length;

  return (
    <ScreenContainer withBottomTabOffset>
      <StatusBar style="dark" />

      <View style={styles.headerRow}>
        <View style={styles.headerText}>
          <Text style={Typography.title}>Medicines</Text>
          <Text style={styles.subtitle}>{activeCount} active prescriptions & supplements</Text>
        </View>
        <Button
          title="Add"
          icon="plus"
          size="sm"
          onPress={() => setModalVisible(true)}
        />
      </View>

      <InputField
        placeholder="Search medicines..."
        leftIcon="search"
        value={searchQuery}
        onChangeText={setSearchQuery}
        rightIcon={searchQuery ? 'close' : undefined}
        onRightIconPress={() => setSearchQuery('')}
        containerStyle={styles.searchBox}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}>
        {FILTER_OPTIONS.map((option) => {
          const active = selectedFilter === option.value;
          return (
            <Pressable
              key={option.value}
              onPress={() => setSelectedFilter(option.value)}
              style={[styles.filterPill, active && styles.filterPillActive]}>
              <Text style={[styles.filterLabel, active && styles.filterLabelActive]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {filteredMedicines.length === 0 ? (
        <Card variant="flat" style={styles.emptyCard}>
          <AppIcon name="search" size={28} color={Colors.textMuted} />
          <Text style={styles.emptyTitle}>No medicines found</Text>
          <Text style={styles.emptyBody}>Try adjusting your search or filter category.</Text>
        </Card>
      ) : (
        filteredMedicines.map((medicine) => (
          <MedicineCard
            key={medicine.id}
            medicine={medicine}
            onMarkTaken={handleMarkTaken}
          />
        ))
      )}

      <AddMedicineModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={addMedicine}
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
    marginBottom: Spacing.base,
  },
  headerText: {
    flex: 1,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 2,
  },
  searchBox: {
    marginBottom: Spacing.md,
  },
  filterRow: {
    gap: Spacing.sm,
    paddingBottom: Spacing.base,
  },
  filterPill: {
    paddingHorizontal: Spacing.base,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  filterLabelActive: {
    color: Colors.textOnPrimary,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
    gap: Spacing.xs,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginTop: Spacing.xs,
  },
  emptyBody: {
    fontSize: 13,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
