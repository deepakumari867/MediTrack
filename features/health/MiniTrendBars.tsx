import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Radii } from '@/constants/theme';

interface MiniTrendBarsProps {
  values: number[];
  color: string;
  softColor: string;
  height?: number;
}

/**
 * Compact sparkline bar chart built with pure Views (no SVG dependency).
 */
export function MiniTrendBars({ values, color, softColor, height = 34 }: MiniTrendBarsProps) {
  if (values.length === 0) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;

  return (
    <View style={[styles.row, { height }]}>
      {values.map((val, index) => {
        const normalized = (val - min) / span;
        const barHeight = Math.max(8, Math.round(height * (0.32 + normalized * 0.68)));
        const isLatest = index === values.length - 1;

        return (
          <View
            key={`${index}-${val}`}
            style={[
              styles.bar,
              {
                height: barHeight,
                backgroundColor: isLatest ? color : softColor,
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 5,
    marginTop: 6,
  },
  bar: {
    flex: 1,
    borderRadius: Radii.xs,
  },
});
