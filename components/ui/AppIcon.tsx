import React from 'react';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import type { ColorValue, StyleProp, ViewStyle } from 'react-native';

import { AppIcons, type AppIconName } from '@/constants/icons';
import { Colors } from '@/constants/theme';

interface AppIconProps {
  name: AppIconName;
  size?: number;
  color?: ColorValue;
  weight?: SymbolViewProps['weight'];
  style?: StyleProp<ViewStyle>;
}

/**
 * Unified cross-platform healthcare icon wrapper.
 * Automatically picks SF Symbols on iOS and Material Symbols on Android/Web.
 */
export function AppIcon({
  name,
  size = 22,
  color = Colors.text,
  weight = 'regular',
  style,
}: AppIconProps) {
  return (
    <SymbolView
      name={AppIcons[name]}
      size={size}
      tintColor={color}
      weight={weight}
      style={style}
    />
  );
}
