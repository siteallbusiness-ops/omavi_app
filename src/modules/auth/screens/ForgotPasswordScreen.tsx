import React, { memo, useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, Text } from '@components/ui';
import { FormInput } from '@components/forms';
import { KeyboardAwareLayout } from '@components/layouts';
import { useTheme } from '@theme';
import { forgotPasswordSchema, type ForgotPasswordFormData } from '@utils/validation';
import type { AuthStackParamList } from '@shared-types/navigation';
import { useForgotPasswordMutation } from '../services/authApi';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

export const ForgotPasswordScreen = memo<Props>(({ navigation }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [submitted, setSubmitted] = useState(false);
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const { control, handleSubmit } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = useCallback(
    async (data: ForgotPasswordFormData) => {
      await forgotPassword(data).unwrap();
      setSubmitted(true);
    },
    [forgotPassword],
  );

  return (
    <KeyboardAwareLayout scrollable padded>
      <View style={[styles.content, { paddingVertical: theme.spacing.xl }]}>
        <Text variant="title" style={{ marginBottom: theme.spacing.sm }}>
          {t('auth.resetPassword')}
        </Text>
        <Text variant="body" color="secondary" style={{ marginBottom: theme.spacing.xl }}>
          {t('auth.resetInstructions')}
        </Text>

        {submitted ? (
          <Text variant="body" color="success" align="center">
            Check your email for reset instructions.
          </Text>
        ) : (
          <>
            <FormInput
              control={control}
              name="email"
              label={t('auth.email')}
              keyboardType="email-address"
            />
            <Button
              title={t('auth.resetPassword')}
              onPress={handleSubmit(onSubmit)}
              loading={isLoading}
              fullWidth
              style={{ marginTop: theme.spacing.xl }}
            />
          </>
        )}

        <Button
          title={t('common.back')}
          variant="ghost"
          onPress={() => navigation.navigate('Login')}
          fullWidth
          style={{ marginTop: theme.spacing.lg }}
        />
      </View>
    </KeyboardAwareLayout>
  );
});

ForgotPasswordScreen.displayName = 'ForgotPasswordScreen';

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
  },
});
