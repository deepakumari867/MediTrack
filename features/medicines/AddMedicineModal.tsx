import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { AppIcon, Button, InputField } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/constants/theme';
import type { MealInstruction, MedicineCategory, NewMedicineInput, TimeSlot } from '@/types';
import { validateMedicineForm, type ValidationErrors } from '@/utils';

interface AddMedicineModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (input: NewMedicineInput) => void;
}

const CATEGORIES: { value: MedicineCategory; label: string }[] = [
  { value: 'prescription', label: 'Prescription' },
  { value: 'vitamin', label: 'Vitamin' },
  { value: 'supplement', label: 'Supplement' },
];

const SLOTS: { value: TimeSlot; label: string; defaultTime: string }[] = [
  { value: 'morning', label: 'Morning', defaultTime: '08:00 AM' },
  { value: 'afternoon', label: 'Afternoon', defaultTime: '01:00 PM' },
  { value: 'evening', label: 'Evening', defaultTime: '06:30 PM' },
  { value: 'night', label: 'Night', defaultTime: '09:30 PM' },
];

const MEAL_OPTIONS: { value: MealInstruction; label: string }[] = [
  { value: 'before_meal', label: 'Before meal' },
  { value: 'with_meal', label: 'With meal' },
  { value: 'after_meal', label: 'After meal' },
];

export function AddMedicineModal({ visible, onClose, onSave }: AddMedicineModalProps) {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [category, setCategory] = useState<MedicineCategory>('prescription');
  const [timeSlot, setTimeSlot] = useState<TimeSlot>('morning');
  const [scheduledTime, setScheduledTime] = useState('08:00 AM');
  const [mealInstruction, setMealInstruction] = useState<MealInstruction>('after_meal');
  const [errors, setErrors] = useState<ValidationErrors>({});

  const resetForm = () => {
    setName('');
    setDosage('');
    setCategory('prescription');
    setTimeSlot('morning');
    setScheduledTime('08:00 AM');
    setMealInstruction('after_meal');
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSave = () => {
    const validationErrors = validateMedicineForm(name, dosage, scheduledTime);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onSave({
      name,
      dosage,
      form: 'tablet',
      category,
      timeSlot,
      scheduledTime,
      mealInstruction,
    });
    handleClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={handleClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.handle} />

          <View style={styles.header}>
            <Text style={styles.title}>Add medicine</Text>
            <Pressable onPress={handleClose} hitSlop={10} style={styles.closeBtn}>
              <AppIcon name="close" size={20} color={Colors.textSecondary} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
            <InputField
              label="Medicine name"
              placeholder="e.g., Amoxicillin"
              leftIcon="pill"
              value={name}
              onChangeText={(text) => {
                setName(text);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              error={errors.name}
            />

            <InputField
              label="Dosage"
              placeholder="e.g., 500 mg"
              value={dosage}
              onChangeText={(text) => {
                setDosage(text);
                if (errors.dosage) setErrors((prev) => ({ ...prev, dosage: undefined }));
              }}
              error={errors.dosage}
            />

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Category</Text>
              <View style={styles.chipsWrap}>
                {CATEGORIES.map((item) => {
                  const active = category === item.value;
                  return (
                    <Pressable
                      key={item.value}
                      onPress={() => setCategory(item.value)}
                      style={[styles.chip, active && styles.chipActive]}>
                      <Text style={[styles.chipText, active && styles.chipTextActive]}>
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Time of day</Text>
              <View style={styles.chipsWrap}>
                {SLOTS.map((item) => {
                  const active = timeSlot === item.value;
                  return (
                    <Pressable
                      key={item.value}
                      onPress={() => {
                        setTimeSlot(item.value);
                        setScheduledTime(item.defaultTime);
                      }}
                      style={[styles.chip, active && styles.chipActive]}>
                      <Text style={[styles.chipText, active && styles.chipTextActive]}>
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <InputField
              label="Reminder time"
              placeholder="08:00 AM"
              leftIcon="clock"
              value={scheduledTime}
              onChangeText={setScheduledTime}
              error={errors.scheduledTime}
            />

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Meal guidance</Text>
              <View style={styles.chipsWrap}>
                {MEAL_OPTIONS.map((item) => {
                  const active = mealInstruction === item.value;
                  return (
                    <Pressable
                      key={item.value}
                      onPress={() => setMealInstruction(item.value)}
                      style={[styles.chip, active && styles.chipActive]}>
                      <Text style={[styles.chipText, active && styles.chipTextActive]}>
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.actions}>
              <Button title="Cancel" variant="outline" onPress={handleClose} style={styles.flexBtn} />
              <Button title="Save Medicine" onPress={handleSave} style={styles.flexBtn} />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(16, 42, 46, 0.42)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
    maxHeight: '88%',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: 'center',
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.base,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: Radii.pill,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    gap: Spacing.base,
    paddingBottom: Spacing.md,
  },
  fieldGroup: {
    gap: 8,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: {
    backgroundColor: Colors.primarySoft,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  chipTextActive: {
    color: Colors.primaryDark,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.sm,
  },
  flexBtn: {
    flex: 1,
  },
});
