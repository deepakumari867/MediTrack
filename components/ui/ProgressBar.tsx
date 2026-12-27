import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Colors, Radii } from '@/constants/theme';

interface ProgressBarProps {
  /** Progress value between 0 and 100. */
  progress: number;
  height?: number;
  fillColor?: string;
  trackColor?: string;
  style?: StyleProp<ViewStyle>;
}

export function ProgressBar({
  progress,
  height = 8,
  fillColor = Colors.primary,
  trackColor = Colors.primarySoft,
  style,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, progress));
  const animated = useRef(new Animated.Value(clamped)).current;

  useEffect(() => {
    Animated.timing(animated, {
      toValue: clamped,
      duration: 420,
      useNativeDriver: false,
    }).start();
  }, [animated, clamped]);

  const widthInterpolated = animated.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.track, { height, backgroundColor: trackColor }, style]}>
      <Animated.View
        style={[
          styles.fill,
          {
            height,
            backgroundColor: fillColor,
            width: widthInterpolated,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: Radii.pill,
  },
});
