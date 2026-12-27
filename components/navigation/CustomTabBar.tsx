import React, { type ComponentProps } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Tabs } from 'expo-router';

import { AppIcon } from '@/components/ui/AppIcon';
import type { AppIconName } from '@/constants/icons';
import { Colors, Layout, Radii, Shadows, Spacing } from '@/constants/theme';

type CustomTabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

interface TabVisualConfig {
  label: string;
  icon: AppIconName;
  activeIcon: AppIconName;
}

const TAB_CONFIG: Record<string, TabVisualConfig> = {
  index: { label: 'Home', icon: 'home', activeIcon: 'homeFilled' },
  medicines: { label: 'Medicines', icon: 'pill', activeIcon: 'pillFilled' },
  reminders: { label: 'Reminders', icon: 'bell', activeIcon: 'bellFilled' },
  health: { label: 'Health', icon: 'heart', activeIcon: 'heartFilled' },
  profile: { label: 'Profile', icon: 'profile', activeIcon: 'profileFilled' },
};

export function CustomTabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: CustomTabBarProps) {
  const bottomPadding = Math.max(insets.bottom, Platform.OS === 'ios' ? 12 : 10);

  return (
    <View style={[styles.outer, { paddingBottom: bottomPadding }]}>
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const config = TAB_CONFIG[route.name] ?? {
            label: descriptors[route.key]?.options.title ?? route.name,
            icon: 'home',
            activeIcon: 'homeFilled',
          };

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          const onLongPress = () => {
            emitter.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: isFocused }}
              accessibilityLabel={config.label}
              onPress={onPress}
              onLongPress={onLongPress}
              style={styles.tabItem}>
              <View style={[styles.iconPill, isFocused && styles.iconPillActive]}>
                <AppIcon
                  name={isFocused ? config.activeIcon : config.icon}
                  size={21}
                  color={isFocused ? Colors.primary : Colors.textMuted}
                  weight={isFocused ? 'semibold' : 'regular'}
                />
              </View>
              <Text
                style={[styles.label, isFocused && styles.labelActive]}
                numberOfLines={1}>
                {config.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    paddingTop: Spacing.sm,
    alignItems: 'center',
    ...Shadows.tabBar,
  },
  bar: {
    width: '100%',
    maxWidth: Layout.maxContentWidth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.xs,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 2,
  },
  iconPill: {
    width: 48,
    height: 32,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  iconPillActive: {
    backgroundColor: Colors.primarySoft,
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  labelActive: {
    fontWeight: '700',
    color: Colors.primary,
  },
});
