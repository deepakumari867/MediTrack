import React from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { Colors, Radii, Spacing } from '@/constants/theme';

export type BadgeVariant = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  showDot?: boolean;
  size?: 'sm' | 'md';
  style?: StyleProp<ViewStyle>;
}

const VARIANT_STYLES: Record<BadgeVariant, { bg: string; text: string; dot: string }> = {
  primary: { bg: Colors.primarySoft, text: Colors.primaryDark, dot: Colors.primary },
  success: { bg: Colors.successSoft, text: Colors.success, dot: Colors.successDot },
  warning: { bg: Colors.warningSoft, text: Colors.warning, dot: Colors.warningDot },
  danger: { bg: Colors.dangerSoft, text: Colors.danger, dot: Colors.dangerDot },
  info: { bg: Colors.infoSoft, text: Colors.info, dot: Colors.infoDot },
  neutral: { bg: Colors.neutralSoft, text: Colors.neutral, dot: Colors.neutralDot },
};

export function Badge({ label, variant = 'primary', showDot = false, size = 'sm', style }: BadgeProps) {
  const palette = VARIANT_STYLES[variant];

  return (
    <View
      style={[
        styles.container,
        size === 'md' ? styles.containerMd : styles.containerSm,
        { backgroundColor: palette.bg },
        style,
      ]}>
      {showDot && <View style={[styles.dot, { backgroundColor: palette.dot }]} />}
      <Text
        style={[
          styles.label,
          size === 'md' ? styles.labelMd : styles.labelSm,
          { color: palette.text },
        ]}
        numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: Radii.pill,
  },
  containerSm: {
    paddingHorizontal: Spacing.sm + 1,
    paddingVertical: 4,
    gap: 5,
  },
  containerMd: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    fontWeight: '600',
  },
  labelSm: {
    fontSize: 11,
    lineHeight: 14,
  },
  labelMd: {
    fontSize: 12,
    lineHeight: 16,
  },
});
