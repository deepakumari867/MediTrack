import React, { type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { Colors, Layout, Spacing } from '@/constants/theme';
import { useResponsive } from '@/hooks/useResponsive';

interface ScreenContainerProps {
  children: ReactNode;
  scrollable?: boolean;
  edges?: Edge[];
  backgroundColor?: string;
  contentContainerStyle?: StyleProp<ViewStyle>;
  withBottomTabOffset?: boolean;
  keyboardAware?: boolean;
  paddingHorizontal?: number;
}

export function ScreenContainer({
  children,
  scrollable = true,
  edges = ['top'],
  backgroundColor = Colors.background,
  contentContainerStyle,
  withBottomTabOffset = false,
  keyboardAware = false,
  paddingHorizontal,
}: ScreenContainerProps) {
  const responsive = useResponsive();
  const hPad = paddingHorizontal ?? responsive.horizontalPadding;
  const bottomPad = withBottomTabOffset ? Layout.tabBarHeight + Spacing.xl : Spacing.xxl;

  const innerContent = scrollable ? (
    <ScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[
        styles.scrollContent,
        { paddingHorizontal: hPad, paddingBottom: bottomPad },
        contentContainerStyle,
      ]}>
      <View style={styles.constrained}>{children}</View>
    </ScrollView>
  ) : (
    <View
      style={[
        styles.flex,
        styles.staticContent,
        { paddingHorizontal: hPad },
        contentContainerStyle,
      ]}>
      <View style={[styles.flex, styles.constrained]}>{children}</View>
    </View>
  );

  return (
    <SafeAreaView edges={edges} style={[styles.safeArea, { backgroundColor }]}>
      {keyboardAware ? (
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          {innerContent}
        </KeyboardAvoidingView>
      ) : (
        innerContent
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: Spacing.md,
    alignItems: 'center',
  },
  staticContent: {
    alignItems: 'center',
  },
  constrained: {
    width: '100%',
    maxWidth: Layout.maxContentWidth,
  },
});
