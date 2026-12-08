import { Preferences } from '@capacitor/preferences';
import { useEffect, useState, useCallback } from 'react';

const THEME_KEY = 'woodshed_lite_theme_v1';

function applyThemeClass(isDark: boolean): void {
  document.documentElement.classList.toggle('dark-theme', isDark);
}

export function useTheme(): {
  isDark: boolean;
  toggleTheme: () => Promise<void>;
} {
  const [isDark, setIsDark] = useState<boolean>(true);

  useEffect(() => {
    let active = true;

    const loadTheme = async () => {
      const { value } = await Preferences.get({ key: THEME_KEY });
      const darkEnabled = value === null ? true : value === 'dark';
      if (!active) return;
      setIsDark(darkEnabled);
      applyThemeClass(darkEnabled);
    };

    void loadTheme();

    return () => {
      active = false;
    };
  }, []);

  const toggleTheme = useCallback(async () => {
    const next = !isDark;
    setIsDark(next);
    applyThemeClass(next);
    await Preferences.set({
      key: THEME_KEY,
      value: next ? 'dark' : 'light',
    });
  }, [isDark]);

  return { isDark, toggleTheme };
}