import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Initialize i18next
// Translation files will be loaded during language feature migration
i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          // English translations will be migrated from assets/i18n/en.json
        },
      },
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already escapes values
    },
  });

export default i18n;
