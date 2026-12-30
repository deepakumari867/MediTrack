import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Button, InputField } from '@/components/ui';
import { Colors, Spacing } from '@/constants/theme';
import { AuthScreenShell } from '@/features/auth/AuthScreenShell';
import { useAppState } from '@/hooks/useAppState';
import { validateRegisterForm, type ValidationErrors } from '@/utils';

export function RegisterScreen() {
  const { register } = useAppState();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    const validationErrors = validateRegisterForm(fullName, email, password, confirmPassword);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const result = await register({ fullName, email, password, confirmPassword });
      if (result.needsEmailConfirmation) {
        Alert.alert(
          'Verify your email',
          'We sent a confirmation link to your email address. Please verify it, then sign in.',
          [{ text: 'Go to Login', onPress: () => router.replace('/(auth)/login') }]
        );
      } else {
        router.replace('/(tabs)');
      }
    } catch (err) {
      Alert.alert(
        'Sign up failed',
        err instanceof Error ? err.message : 'Could not create your account.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthScreenShell
      title="Create your account"
      subtitle="Start managing your medicines and daily health records with calm simplicity."
      footer={
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <Pressable onPress={() => router.replace('/(auth)/login')} hitSlop={8}>
            <Text style={styles.footerLink}>Sign in</Text>
          </Pressable>
        </View>
      }>
      <InputField
        label="Full name"
        placeholder="e.g., Ananya Sharma"
        leftIcon="profile"
        value={fullName}
        onChangeText={(text) => {
          setFullName(text);
          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
        }}
        error={errors.fullName}
        autoCapitalize="words"
        textContentType="name"
      />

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
        placeholder="At least 6 characters"
        leftIcon="lock"
        isPassword
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
        }}
        error={errors.password}
        autoCapitalize="none"
        textContentType="newPassword"
      />

      <InputField
        label="Confirm password"
        placeholder="Re-enter your password"
        leftIcon="lock"
        isPassword
        value={confirmPassword}
        onChangeText={(text) => {
          setConfirmPassword(text);
          if (errors.confirmPassword)
            setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
        }}
        error={errors.confirmPassword}
        autoCapitalize="none"
        textContentType="newPassword"
      />

      <Text style={styles.termsText}>
        By continuing, you agree to keep your personal health preferences stored locally during
        this preview.
      </Text>

      <Button
        title="Create Account"
        onPress={handleSubmit}
        loading={isSubmitting}
        size="lg"
        fullWidth
        icon="check"
      />
    </AuthScreenShell>
  );
}

const styles = StyleSheet.create({
  termsText: {
    fontSize: 12,
    lineHeight: 17,
    color: Colors.textMuted,
    marginTop: -Spacing.xs,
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
