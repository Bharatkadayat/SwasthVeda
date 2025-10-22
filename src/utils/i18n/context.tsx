import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, defaultLanguage } from './languages';
import { translations, Translations } from './translations';
import { minimalTranslations } from './translations-minimal';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  translations: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(defaultLanguage);

  useEffect(() => {
    // Load saved language preference
    const savedLanguage = localStorage.getItem('swasthvedha_language') as Language;
    if (savedLanguage && translations[savedLanguage]) {
      setLanguageState(savedLanguage);
      updateDocumentLanguage(savedLanguage);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('swasthvedha_language', lang);
    updateDocumentLanguage(lang);
  };

  const updateDocumentLanguage = (lang: Language) => {
    // Update document language and direction
    document.documentElement.lang = lang;
    
    // Add font classes for Devanagari scripts
    const body = document.body;
    body.classList.remove('font-devanagari', 'font-english');
    
    if (lang === 'hi' || lang === 'ne' || lang === 'sa') {
      body.classList.add('font-devanagari');
    } else {
      body.classList.add('font-english');
    }
  };

  // Translation function that handles nested keys with fallbacks
  const t = (key: string): string => {
    try {
      const keys = key.split('.');
      
      // For marketplace keys, use minimal translations first (since main translations don't have marketplace)
      if (keys[0] === 'marketplace') {
        let minimalResult: any = minimalTranslations[language];
        let found = true;
        
        for (const k of keys) {
          if (minimalResult && typeof minimalResult === 'object' && k in minimalResult) {
            minimalResult = minimalResult[k];
          } else {
            found = false;
            break;
          }
        }
        
        if (found && typeof minimalResult === 'string') {
          return minimalResult;
        }
        
        // Fallback to English minimal for marketplace
        if (language !== 'en') {
          let englishResult: any = minimalTranslations['en'];
          for (const fallbackKey of keys) {
            if (englishResult && typeof englishResult === 'object' && fallbackKey in englishResult) {
              englishResult = englishResult[fallbackKey];
            } else {
              return key;
            }
          }
          return typeof englishResult === 'string' ? englishResult : key;
        }
        
        return key;
      }
      
      // For other keys, try main translations first
      let result: any = translations[language];
      let found = true;
      
      for (const k of keys) {
        if (result && typeof result === 'object' && k in result) {
          result = result[k];
        } else {
          found = false;
          break;
        }
      }
      
      if (found && typeof result === 'string') {
        return result;
      }
      
      // Try minimal translations as fallback
      let minimalResult: any = minimalTranslations[language];
      found = true;
      
      for (const k of keys) {
        if (minimalResult && typeof minimalResult === 'object' && k in minimalResult) {
          minimalResult = minimalResult[k];
        } else {
          found = false;
          break;
        }
      }
      
      if (found && typeof minimalResult === 'string') {
        return minimalResult;
      }
      
      // Final fallback to English minimal translations
      if (language !== 'en') {
        let englishResult: any = minimalTranslations['en'];
        for (const fallbackKey of keys) {
          if (englishResult && typeof englishResult === 'object' && fallbackKey in englishResult) {
            englishResult = englishResult[fallbackKey];
          } else {
            return key; // Return key as last resort
          }
        }
        return typeof englishResult === 'string' ? englishResult : key;
      }
      
      return key; // Return the key itself if translation not found
    } catch (error) {
      console.error(`Error translating key "${key}":`, error);
      return key;
    }
  };

  const value = {
    language,
    setLanguage,
    t,
    translations: translations[language] || minimalTranslations[language],
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};