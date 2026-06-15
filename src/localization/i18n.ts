import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { STORAGE_KEYS } from '@app/constants';
import { StorageService } from '@services/storage';
import en from './locales/en';
import es from './locales/es';

export const SUPPORTED_LOCALES = ['en', 'es'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

const storedLocale = StorageService.getString(STORAGE_KEYS.LOCALE) as
  | SupportedLocale
  | undefined;

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
  },
  lng: storedLocale ?? 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
  compatibilityJSON: 'v4',
});

export const changeLocale = (locale: SupportedLocale): void => {
  i18n.changeLanguage(locale);
  StorageService.setString(STORAGE_KEYS.LOCALE, locale);
};

export default i18n;
