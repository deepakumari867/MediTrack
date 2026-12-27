import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { AppIcon, Button, InputField } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/constants/theme';
import type { NewVitalInput, VitalType } from '@/types';

interface LogVitalModalProps {
  visible: boolean;
  initialType?: VitalType;
  onClose: () => void;
  onSave: (input: NewVitalInput) => void;
}

const VITAL_OPTIONS: { type: VitalType; label: string; placeholder: string; unit: string }[] = [
  { type: 'blood_pressure', label: 'Blood Pressure', placeholder: 'e.g., 118/76', unit: 'mmHg' },
  { type: 'heart_rate', label: 'Heart Rate', placeholder: 'e.g., 72', unit: 'bpm' },
  { type: 'blood_glucose', label: 'Blood Glucose', placeholder: 'e.g., 102', unit: 'mg/dL' },
  { type: 'weight', label: 'Weight', placeholder: 'e.g., 64.0', unit: 'kg' },
];

export function LogVitalModal({
  visible,
  initialType = 'blood_pressure',
  onClose,
  onSave,
}: LogVitalModalProps) {
  const [selectedType, setSelectedType] = useState<VitalType>(initialType);
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    if (visible) {
      setSelectedType(initialType);
      setValue('');
      setError(undefined);
    }
  }, [initialType, visible]);

  const activeMeta = VITAL_OPTIONS.find((v) => v.type === selectedType) ?? VITAL_OPTIONS[0];

  const handleSave = () => {
    if (!value.trim()) {
      setError(`Please enter a ${activeMeta.label.toLowerCase()} reading.`);
      return;
    }
    onSave({ type: selectedType, value });
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.handle} />

          <View style={styles.header}>
            <Text style={styles.title}>Log health vital</Text>
            <Pressable onPress={onClose} hitSlop={10} style={styles.closeBtn}>
              <AppIcon name="close" size={20} color={Colors.textSecondary} />
            </Pressable>
          </View>

          <View style={styles.chipsWrap}>
            {VITAL_OPTIONS.map((option) => {
              const active = option.type === selectedType;
              return (
                <Pressable
                  key={option.type}
                  onPress={() => {
                    setSelectedType(option.type);
                    setValue('');
                    setError(undefined);
                  }}
                  style={[styles.chip, active && styles.chipActive]}>
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <InputField
            label={`${activeMeta.label} (${activeMeta.unit})`}
            placeholder={activeMeta.placeholder}
            value={value}
            onChangeText={(text) => {
              setValue(text);
              if (error) setError(undefined);
            }}
            error={error}
            keyboardType={selectedType === 'blood_pressure' ? 'numbers-and-punctuation' : 'decimal-pad'}
          />

          <View style={styles.actions}>
            <Button title="Cancel" variant="outline" onPress={onClose} style={styles.flexBtn} />
            <Button title="Save Reading" onPress={handleSave} style={styles.flexBtn} />
          </View>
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
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xxl,
    gap: Spacing.base,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    marginTop: Spacing.xs,
  },
  flexBtn: {
    flex: 1,
  },
});
