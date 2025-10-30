import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      welcome: 'Welcome',
      homeDetail: 'This is a React Router SPA using MUI and Tailwind.',
      about: 'About',
      aboutDetail: 'This page demonstrates routing with React Router.'
    }
  },
  zh: {
    translation: {
      welcome: '欢迎',
      homeDetail: '这是使用 MUI 和 Tailwind 的 React Router 单页应用。',
      about: '关于',
      aboutDetail: '此页面用于演示 React Router 路由。'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });

export default i18n;
