import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { CURATED_TRANSLATIONS, LANGUAGES } from '../data/translations';

interface TranslationContextValue {
  language: string;
  setLanguage: (code: string) => void;
  t: (text: string) => string;
  isTranslating: boolean;
}

const TranslationContext = createContext<TranslationContextValue>({
  language: 'en',
  setLanguage: () => undefined,
  t: (text) => text,
  isTranslating: false,
});

const STORAGE_PREFIX = 'fmt_i18n_v1_';

async function translateSingleString(text: string, apiLang: string): Promise<string> {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
    apiLang
  )}&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url);
  if (!res.ok) return text;
  const data = (await res.json()) as Array<Array<[string]>>;
  if (!Array.isArray(data) || !Array.isArray(data[0])) return text;
  return data[0].map((part) => part[0] ?? '').join('') || text;
}

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<string>(() => {
    try {
      return localStorage.getItem('fmt_lang') || 'en';
    } catch {
      return 'en';
    }
  });

  const [cache, setCache] = useState<Record<string, Record<string, string>>>(() => {
    const initial: Record<string, Record<string, string>> = {};
    try {
      for (const lang of LANGUAGES) {
        if (lang.code === 'en') continue;
        const raw = localStorage.getItem(STORAGE_PREFIX + lang.code);
        if (raw) {
          initial[lang.code] = JSON.parse(raw) as Record<string, string>;
        }
      }
    } catch {
      // ignore storage errors
    }
    return initial;
  });

  const [isTranslating, setIsTranslating] = useState(false);
  const pendingRef = useRef<Set<string>>(new Set());
  const inFlightRef = useRef<Set<string>>(new Set());
  const timerRef = useRef<number | null>(null);

  const setLanguage = useCallback((code: string) => {
    setLanguageState(code);
    try {
      localStorage.setItem('fmt_lang', code);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const langMeta = LANGUAGES.find((l) => l.code === language);
    document.documentElement.lang = language;
    document.documentElement.dir = langMeta?.rtl ? 'rtl' : 'ltr';
  }, [language]);

  const flushQueue = useCallback(
    async (targetLang: string) => {
      if (targetLang === 'en') return;
      const langMeta = LANGUAGES.find((l) => l.code === targetLang);
      if (!langMeta) return;

      const batch = Array.from(pendingRef.current);
      pendingRef.current.clear();
      if (batch.length === 0) return;

      setIsTranslating(true);
      const nextEntries: Record<string, string> = {};

      const chunkSize = 8;
      for (let i = 0; i < batch.length; i += chunkSize) {
        const chunk = batch.slice(i, i + chunkSize);
        await Promise.all(
          chunk.map(async (source) => {
            try {
              const translated = await translateSingleString(source, langMeta.apiCode);
              if (translated) {
                nextEntries[source] = translated;
              }
            } catch {
              // keep English fallback when offline
            } finally {
              inFlightRef.current.delete(`${targetLang}::${source}`);
            }
          })
        );
      }

      if (Object.keys(nextEntries).length > 0) {
        setCache((prev) => {
          const merged = {
            ...(prev[targetLang] ?? {}),
            ...nextEntries,
          };
          try {
            localStorage.setItem(STORAGE_PREFIX + targetLang, JSON.stringify(merged));
          } catch {
            // ignore quota errors
          }
          return {
            ...prev,
            [targetLang]: merged,
          };
        });
      }
      setIsTranslating(false);
    },
    []
  );

  const t = useCallback(
    (text: string): string => {
      if (!text || language === 'en') return text;

      const curated = CURATED_TRANSLATIONS[language]?.[text];
      if (curated) return curated;

      const cached = cache[language]?.[text];
      if (cached) return cached;

      const key = `${language}::${text}`;
      if (!inFlightRef.current.has(key)) {
        inFlightRef.current.add(key);
        pendingRef.current.add(text);

        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
        }
        timerRef.current = window.setTimeout(() => {
          timerRef.current = null;
          void flushQueue(language);
        }, 60);
      }

      return text;
    },
    [language, cache, flushQueue]
  );

  useEffect(() => {
    pendingRef.current.clear();
    inFlightRef.current.clear();
  }, [language]);

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t, isTranslating }}>
      {children}
    </TranslationContext.Provider>
  );
};

export function useTranslation(): TranslationContextValue {
  return useContext(TranslationContext);
}
