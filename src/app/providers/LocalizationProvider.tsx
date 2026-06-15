import React from 'react';
import { I18nextProvider } from 'react-i18next';
import { i18n } from '@localization';

interface LocalizationProviderProps {
  children: React.ReactNode;
}

export const LocalizationProvider: React.FC<LocalizationProviderProps> = ({
  children,
}) => <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
