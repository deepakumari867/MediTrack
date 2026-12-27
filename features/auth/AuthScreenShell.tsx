import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';

import { AppIcon, AppLogo, Card, ScreenContainer } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/constants/theme';

interface AuthScreenShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
  showBack?: boolean;
}

export function AuthScreenShell({
  title,
  subtitle,
  children,
  footer,
  showBack = true,
}: AuthScreenShellProps) {
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/onboarding');
    }
  };

  return (
    <ScreenContainer edges={['top', 'bottom']} keyboardAware contentContainerStyle={styles.scrollContent}>
      <StatusBar style="dark" />

      <View style={styles.topRow}>
        {showBack ? (
          <Pressable
            onPress={handleBack}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backButton}>
            <AppIcon name="arrowLeft" size={20} color={Colors.text} weight="semibold" />
          </Pressable>
        ) : (
          <View style={styles.backSpacer} />
        )}
      </View>

      <View style={styles.header}>
        <AppLogo size="md" />
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      <Card padding="lg" style={styles.formCard}>
        {children}
      </Card>

      <View style={styles.previewNotice}>
        <AppIcon name="shield" size={16} color={Colors.primary} />
        <Text style={styles.previewNoticeText}>
          Frontend preview mode — no data is sent to a server yet.
        </Text>
      </View>

      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: Radii.md,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backSpacer: {
    height: 42,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.sm,
  },
  title: {
    marginTop: Spacing.md,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
    color: Colors.text,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: Spacing.xs + 2,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.textSecondary,
    textAlign: 'center',
    maxWidth: 320,
  },
  formCard: {
    gap: Spacing.base,
  },
  previewNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs + 2,
    marginTop: Spacing.base,
    paddingHorizontal: Spacing.md,
  },
  previewNoticeText: {
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  footer: {
    marginTop: Spacing.xl,
    alignItems: 'center',
  },
});
