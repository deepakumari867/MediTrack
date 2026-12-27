import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Palette, Radii } from '@/constants/theme';

interface AppLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'inverted';
  showWordmark?: boolean;
  tagline?: string;
}

const MARK_SIZES = {
  sm: 36,
  md: 54,
  lg: 88,
};

/**
 * Simple, trustworthy healthcare-inspired MediTrack mark:
 * A rounded squircle badge containing a crisp medical cross with a calm pulse accent dot.
 */
export function AppLogo({
  size = 'md',
  variant = 'default',
  showWordmark = false,
  tagline,
}: AppLogoProps) {
  const dimension = MARK_SIZES[size];
  const radius = Math.round(dimension * 0.3);
  const armLength = Math.round(dimension * 0.5);
  const armThickness = Math.max(5, Math.round(dimension * 0.16));
  const dotSize = Math.max(5, Math.round(dimension * 0.14));

  const isInverted = variant === 'inverted';
  const badgeBg = isInverted ? Palette.white : Colors.primary;
  const crossColor = isInverted ? Colors.primary : Palette.white;
  const ringBg = isInverted ? 'rgba(255,255,255,0.18)' : Colors.primarySoft;

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.outerRing,
          {
            width: dimension + 16,
            height: dimension + 16,
            borderRadius: radius + 8,
            backgroundColor: ringBg,
          },
        ]}>
        <View
          style={[
            styles.badge,
            {
              width: dimension,
              height: dimension,
              borderRadius: radius,
              backgroundColor: badgeBg,
            },
          ]}>
          {/* Medical cross vertical arm */}
          <View
            style={[
              styles.crossArm,
              {
                width: armThickness,
                height: armLength,
                borderRadius: armThickness / 2,
                backgroundColor: crossColor,
              },
            ]}
          />
          {/* Medical cross horizontal arm */}
          <View
            style={[
              styles.crossArm,
              {
                width: armLength,
                height: armThickness,
                borderRadius: armThickness / 2,
                backgroundColor: crossColor,
              },
            ]}
          />
          {/* Soft teal accent dot symbolizing daily vital tracking */}
          <View
            style={[
              styles.pulseDot,
              {
                width: dotSize,
                height: dotSize,
                borderRadius: dotSize / 2,
                top: Math.round(dimension * 0.16),
                right: Math.round(dimension * 0.16),
                backgroundColor: isInverted ? Palette.teal400 : Palette.teal300,
              },
            ]}
          />
        </View>
      </View>

      {showWordmark && (
        <View style={styles.textBlock}>
          <Text
            style={[
              styles.wordmark,
              size === 'lg' ? styles.wordmarkLg : styles.wordmarkMd,
              isInverted && styles.wordmarkInverted,
            ]}>
            Medi<Text style={isInverted ? styles.wordmarkAccentInverted : styles.wordmarkAccent}>Track</Text>
          </Text>
          {tagline ? (
            <Text style={[styles.tagline, isInverted && styles.taglineInverted]}>{tagline}</Text>
          ) : null}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
  },
  outerRing: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  crossArm: {
    position: 'absolute',
  },
  pulseDot: {
    position: 'absolute',
  },
  textBlock: {
    alignItems: 'center',
    marginTop: 14,
  },
  wordmark: {
    fontWeight: '800',
    letterSpacing: -0.6,
    color: Colors.text,
  },
  wordmarkLg: {
    fontSize: 34,
    lineHeight: 40,
  },
  wordmarkMd: {
    fontSize: 24,
    lineHeight: 30,
  },
  wordmarkInverted: {
    color: Palette.white,
  },
  wordmarkAccent: {
    color: Colors.primary,
  },
  wordmarkAccentInverted: {
    color: Palette.teal200,
  },
  tagline: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: Colors.textMuted,
    textAlign: 'center',
    maxWidth: 260,
    borderRadius: Radii.sm,
  },
  taglineInverted: {
    color: 'rgba(255,255,255,0.86)',
  },
});
