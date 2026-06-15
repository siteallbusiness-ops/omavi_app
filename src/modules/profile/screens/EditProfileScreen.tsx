import React, { memo, useCallback, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, Text } from '@components/ui';
import { FormInput } from '@components/forms';
import { KeyboardAwareLayout } from '@components/layouts';
import { useTheme } from '@theme';
import { editProfileSchema, type EditProfileFormData } from '@utils/validation';
import type { ProfileStackParamList } from '@shared-types/navigation';
import { useAuth } from '@modules/auth';
import { useUpdateProfileMutation } from '../services/profileApi';

type Props = NativeStackScreenProps<ProfileStackParamList, 'EditProfile'>;

export const EditProfileScreen = memo<Props>(({ navigation }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { user, updateUser } = useAuth();
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  const { control, handleSubmit, reset } = useForm<EditProfileFormData>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
    },
  });

  useEffect(() => {
    if (user) {
      reset({ firstName: user.firstName, lastName: user.lastName });
    }
  }, [user, reset]);

  const onSubmit = useCallback(
    async (data: EditProfileFormData) => {
      const updated = await updateProfile(data).unwrap();
      updateUser(updated);
      navigation.goBack();
    },
    [navigation, updateProfile, updateUser],
  );

  return (
    <KeyboardAwareLayout scrollable padded>
      <View style={[styles.content, { paddingVertical: theme.spacing.lg }]}>
        <Text variant="title" style={{ marginBottom: theme.spacing.xl }}>
          {t('profile.editProfile')}
        </Text>

        <FormInput
          control={control}
          name="firstName"
          label={t('auth.firstName')}
          autoCapitalize="words"
        />
        <View style={{ height: theme.spacing.md }} />
        <FormInput
          control={control}
          name="lastName"
          label={t('auth.lastName')}
          autoCapitalize="words"
        />

        <Button
          title={t('common.save')}
          onPress={handleSubmit(onSubmit)}
          loading={isLoading}
          fullWidth
          style={{ marginTop: theme.spacing.xl }}
        />
      </View>
    </KeyboardAwareLayout>
  );
});

EditProfileScreen.displayName = 'EditProfileScreen';

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
});
