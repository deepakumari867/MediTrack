import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Palette } from '@/constants/theme';

interface ProgressRingProps {
  /** Percentage from 0 to 100 */
  percentage: number;
  size?: number;
  strokeWidth?: number;
  activeColor?: string;
  trackColor?: string;
  centerBg?: string;
  valueTextColor?: string;
  label?: string;
}

/**
 * Pure React Native circular progress ring using two clipped half-arcs.
 * Cross-platform across iOS, Android, and Web with no native SVG dependency.
 *
 * Geometry:
 * - A bordered circle with top+right active spans 270deg..90deg (right half at 45deg).
 *   At -135deg it hides inside the left half; rotating +0..180deg sweeps 12 -> 6 o'clock.
 * - A bordered circle with bottom+left active spans 90deg..270deg (left half at 45deg).
 *   At -135deg it hides inside the right half; rotating +0..180deg sweeps 6 -> 12 o'clock.
 */
export function ProgressRing({
  percentage,
  size = 86,
  strokeWidth = 8,
  activeColor = Palette.white,
  trackColor = 'rgba(255,255,255,0.24)',
  centerBg = 'transparent',
  valueTextColor = Palette.white,
  label,
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, percentage));
  const half = size / 2;

  const firstHalfDeg = -135 + Math.min(clamped, 50) * 3.6;
  const secondHalfDeg = -135 + Math.max(0, clamped - 50) * 3.6;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Background track */}
      <View
        style={[
          styles.trackRing,
          {
            width: size,
            height: size,
            borderRadius: half,
            borderWidth: strokeWidth,
            borderColor: trackColor,
          },
        ]}
      />

      {/* Right half: 0% to 50% (12 o'clock to 6 o'clock) */}
      {clamped > 0 && (
        <View
          style={[
            styles.halfClip,
            { width: half, height: size, left: half },
          ]}>
          <View
            style={[
              styles.arcCircle,
              {
                width: size,
                height: size,
                borderRadius: half,
                borderWidth: strokeWidth,
                left: -half,
                borderTopColor: activeColor,
                borderRightColor: activeColor,
                borderBottomColor: 'transparent',
                borderLeftColor: 'transparent',
                transform: [{ rotate: `${firstHalfDeg}deg` }],
              },
            ]}
          />
        </View>
      )}

      {/* Left half: 50% to 100% (6 o'clock to 12 o'clock) */}
      {clamped > 50 && (
        <View
          style={[
            styles.halfClip,
            { width: half, height: size, left: 0 },
          ]}>
          <View
            style={[
              styles.arcCircle,
              {
                width: size,
                height: size,
                borderRadius: half,
                borderWidth: strokeWidth,
                left: 0,
                borderBottomColor: activeColor,
                borderLeftColor: activeColor,
                borderTopColor: 'transparent',
                borderRightColor: 'transparent',
                transform: [{ rotate: `${secondHalfDeg}deg` }],
              },
            ]}
          />
        </View>
      )}

      {/* Inner label cutout */}
      <View
        style={[
          styles.inner,
          {
            width: size - strokeWidth * 2,
            height: size - strokeWidth * 2,
            borderRadius: (size - strokeWidth * 2) / 2,
            backgroundColor: centerBg,
          },
        ]}>
        <Text style={[styles.value, { color: valueTextColor, fontSize: Math.round(size * 0.24) }]}>
          {Math.round(clamped)}%
        </Text>
        {label ? (
          <Text style={[styles.label, { color: valueTextColor }]}>{label}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  trackRing: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  halfClip: {
    position: 'absolute',
    top: 0,
    overflow: 'hidden',
  },
  arcCircle: {
    position: 'absolute',
    top: 0,
  },
  inner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    opacity: 0.88,
    marginTop: -1,
  },
});
