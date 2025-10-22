export type Language = 'en' | 'hi' | 'ne' | 'sa';

export const languages: Record<Language, { name: string; nativeName: string; flag: string }> = {
  en: { name: 'English', nativeName: 'English', flag: '🇺🇸' },
  hi: { name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  ne: { name: 'Nepali', nativeName: 'नेपाली', flag: '🇳🇵' },
  sa: { name: 'Sanskrit', nativeName: 'संस्कृतम्', flag: '🕉️' }
};

export const defaultLanguage: Language = 'en';