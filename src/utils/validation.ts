import { z } from 'zod';

export const emailSchema = z
  .string()
  .min(1, 'validation.required')
  .email('validation.invalidEmail');

export const passwordSchema = z
  .string()
  .min(1, 'validation.required')
  .min(8, 'validation.passwordMin');

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const registerSchema = z
  .object({
    firstName: z.string().min(1, 'validation.required'),
    lastName: z.string().min(1, 'validation.required'),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'validation.required'),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'validation.passwordMatch',
    path: ['confirmPassword'],
  });

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const editProfileSchema = z.object({
  firstName: z.string().min(1, 'validation.required'),
  lastName: z.string().min(1, 'validation.required'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type EditProfileFormData = z.infer<typeof editProfileSchema>;
