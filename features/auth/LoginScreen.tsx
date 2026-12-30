import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Button, InputField } from '@/components/ui';
import { Colors, Spacing } from '@/constants/theme';
import { AuthScreenShell } from '@/features/auth/AuthScreenShell';
import { useAppState } from '@/hooks/useAppState';
import { validateLoginForm, type ValidationErrors } from '@/utils';

export function LoginScreen() {
  const { login } = useAppState();
  const [email, setEmail] = useState('ananya.sharma@example.com');
  const [password, setPassword] = useState('meditrack');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    const validationErrors = validateLoginForm(email, password);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await login({ email, password });
      router.replace('/(tabs)');
    } catch (err) {
      Alert.alert(
        'Sign in failed',
        err instanceof Error ? err.message : 'Please check your email and password.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    Alert.alert(
      'Password reset',
      'Password recovery will be connected when backend authentication is integrated.'
    );
  };

  return (
    <AuthScreenShell
      title="Welcome back"
      subtitle="Sign in to stay on top of your medicines, reminders, and health records."
      footer={
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>New to MediTrack?</Text>
          <Pressable onPress={() => router.replace('/(auth)/register')} hitSlop={8}>
            <Text style={styles.footerLink}>Create account</Text>
          </Pressable>
        </View>
      }>
      <InputField
        label="Email address"
        placeholder="you@example.com"
        leftIcon="mail"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
        }}
        error={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="emailAddress"
      />

      <InputField
        label="Password"
        placeholder="Enter your password"
        leftIcon="lock"
        isPassword
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
        }}
        error={errors.password}
        autoCapitalize="none"
        textContentType="password"
      />

      <View style={styles.forgotRow}>
        <Pressable onPress={handleForgotPassword} hitSlop={8}>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </Pressable>
      </View>

      <Button
        title="Sign In"
        onPress={handleSubmit}
        loading={isSubmitting}
        size="lg"
        fullWidth
        icon="arrowRight"
        iconPosition="right"
      />
    </AuthScreenShell>
  );
}

const styles = StyleSheet.create({
  forgotRow: {
    alignItems: 'flex-end',
    marginTop: -Spacing.xs,
  },
  forgotText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  footerText: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  footerLink: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
  },
});
