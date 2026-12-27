import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppIcon, ToggleSwitch } from '@/components/ui';
import type { AppIconName } from '@/constants/icons';
import { Colors, Radii, Spacing } from '@/constants/theme';

interface SettingRowProps {
  icon: AppIconName;
  iconBg?: string;
  iconColor?: string;
  title: string;
  subtitle?: string;
  showDivider?: boolean;
  /** Render a toggle switch when provided */
  toggleValue?: boolean;
  onToggleChange?: (next: boolean) => void;
  /** Render a chevron button when provided */
  onPress?: () => void;
}

export function SettingRow({
  icon,
  iconBg = Colors.primarySoft,
  iconColor = Colors.primary,
  title,
  subtitle,
  showDivider = true,
  toggleValue,
  onToggleChange,
  onPress,
}: SettingRowProps) {
  const isToggle = typeof toggleValue === 'boolean' && Boolean(onToggleChange);

  const rowContent = (
    <View style={[styles.row, showDivider && styles.divider]}>
      <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
        <AppIcon name={icon} size={19} color={iconColor} weight="semibold" />
      </View>

      <View style={styles.textGroup}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      {isToggle ? (
        <ToggleSwitch
          value={toggleValue}
          onValueChange={onToggleChange!}
          accessibilityLabel={title}
        />
      ) : (
        <AppIcon name="chevronRight" size={16} color={Colors.textSubtle} weight="semibold" />
      )}
    </View>
  );

  if (onPress && !isToggle) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={title}
        style={({ pressed }) => pressed && styles.pressed}>
        {rowContent}
      </Pressable>
    );
  }

  return rowContent;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textGroup: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  pressed: {
    backgroundColor: Colors.background,
  },
});
