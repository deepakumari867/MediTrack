import React from 'react';
import { Platform, Switch } from 'react-native';

import { Colors, Palette } from '@/constants/theme';

interface ToggleSwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  accessibilityLabel: string;
  disabled?: boolean;
}

export function ToggleSwitch({
  value,
  onValueChange,
  accessibilityLabel,
  disabled = false,
}: ToggleSwitchProps) {
  return (
    <Switch
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel}
      trackColor={{
        false: Palette.slate200,
        true: Palette.teal400,
      }}
      thumbColor={
        Platform.OS === 'android' ? (value ? Colors.primary : Palette.white) : Palette.white
      }
      ios_backgroundColor={Palette.slate200}
    />
  );
}
