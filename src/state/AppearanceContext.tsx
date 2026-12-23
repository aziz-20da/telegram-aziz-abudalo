
import AsyncStorage from '@react-native-async-storage/async-storage';

import React, {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';

const STORAGE_KEY = '@telegram_aziz_appearance_v1';

export type ThemeMode = 'light' | 'dark';

export type AppearanceSettings = {
  theme: ThemeMode;
  accent: string;
  fontSize: number;
};

export const ACCENT_COLORS = [
  { name: 'Telegram Blue', color: '#229ED9' },
  { name: 'Purple', color: '#8065D1' },
  { name: 'Green', color: '#259D83' },
  { name: 'Orange', color: '#DB8B32' },
  { name: 'Pink', color: '#CF638F' },
];

const DEFAULT_SETTINGS: AppearanceSettings = {
  theme: 'light',
  accent: '#229ED9',
  fontSize: 16,
};

type AppearanceContextType = {
  appearance: AppearanceSettings;
  appearanceReady: boolean;
  setTheme: (theme: ThemeMode) => void;
  setAccent: (color: string) => void;
  setFontSize: (size: number) => void;
  resetAppearance: () => void;
};

const AppearanceContext = createContext<
  AppearanceContextType | undefined
>(undefined);

export function AppearanceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [appearance, setAppearance] =
    useState<AppearanceSettings>(DEFAULT_SETTINGS);

  const [appearanceReady, setAppearanceReady] =
    useState(false);

  const saveQueue =
    useRef<Promise<void>>(Promise.resolve());

  // Restore saved appearance preferences
  useEffect(() => {
    let active = true;

    async function loadAppearance() {
      try {
        const stored = await AsyncStorage.getItem(
          STORAGE_KEY
        );

        if (stored && active) {
          const saved = JSON.parse(stored);

          const theme: ThemeMode =
            saved.theme === 'dark' ? 'dark' : 'light';

          const accent =
            ACCENT_COLORS.some(
              option => option.color === saved.accent
            )
              ? saved.accent
              : DEFAULT_SETTINGS.accent;

          const fontSize =
            typeof saved.fontSize === 'number' &&
            Number.isFinite(saved.fontSize)
              ? Math.min(
                  22,
                  Math.max(13, Math.round(saved.fontSize))
                )
              : DEFAULT_SETTINGS.fontSize;

          setAppearance({
            theme,
            accent,
            fontSize,
          });
        }
      } catch (error) {
        console.error(
          'Error loading appearance:',
          error
        );
      } finally {
        if (active) {
          setAppearanceReady(true);
        }
      }
    }

    loadAppearance();

    return () => {
      active = false;
    };
  }, []);

  // Save settings whenever they change
  useEffect(() => {
    if (!appearanceReady) return;

    const json = JSON.stringify(appearance);

    saveQueue.current = saveQueue.current
      .catch(() => {})
      .then(() =>
        AsyncStorage.setItem(STORAGE_KEY, json)
      )
      .catch(error => {
        console.error(
          'Error saving appearance:',
          error
        );
      });
  }, [appearance, appearanceReady]);

  function setTheme(theme: ThemeMode) {
    if (!appearanceReady) return;

    setAppearance(previous => ({
      ...previous,
      theme,
    }));
  }

  function setAccent(color: string) {
    if (!appearanceReady) return;

    if (
      !ACCENT_COLORS.some(
        option => option.color === color
      )
    ) {
      return;
    }

    setAppearance(previous => ({
      ...previous,
      accent: color,
    }));
  }

  function setFontSize(size: number) {
    if (!appearanceReady) return;

    const safeSize = Math.min(
      22,
      Math.max(13, Math.round(size))
    );

    setAppearance(previous => ({
      ...previous,
      fontSize: safeSize,
    }));
  }

  function resetAppearance() {
    if (!appearanceReady) return;

    setAppearance({ ...DEFAULT_SETTINGS });
  }

  return (
    <AppearanceContext.Provider
      value={{
        appearance,
        appearanceReady,
        setTheme,
        setAccent,
        setFontSize,
        resetAppearance,
      }}
    >
      {children}
    </AppearanceContext.Provider>
  );
}

export function useAppearance() {
  const context = useContext(AppearanceContext);

  if (!context) {
    throw new Error(
      'useAppearance must be used inside AppearanceProvider'
    );
  }

  return context;
}
