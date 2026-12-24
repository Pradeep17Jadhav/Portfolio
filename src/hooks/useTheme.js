import { useCallback, useEffect } from 'react';
import { useColorScheme } from 'uireload';

/* The script in `public/index.html` reads the same key. */
const STORAGE_KEY = 'pj-theme';

/**
 * The site's theme, kept by uireload's `useColorScheme`: it saves the choice, follows the system until
 * there is one, and keeps open tabs in step. `data-theme` is what `styles/tokens.css` is keyed on.
 */
export default function useTheme() {
  const { scheme, setPreference } = useColorScheme({ storageKey: STORAGE_KEY });
  const theme = scheme === 'dark' ? 'dark' : 'light';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#09090a' : '#f3f0e9');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add('theme-transition');
    window.setTimeout(() => root.classList.remove('theme-transition'), 420);
    setPreference(theme === 'dark' ? 'light' : 'dark');
  }, [setPreference, theme]);

  return { theme, toggleTheme };
}
