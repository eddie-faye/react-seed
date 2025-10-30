"use client";
import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import zh from '../../messages/zh.json';
import en from '../../messages/en.json';

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      zh: {translation: zh as any},
      en: {translation: en as any}
    },
    lng: 'zh',
    fallbackLng: 'zh',
    interpolation: {escapeValue: false}
  });
}

export default i18n;
