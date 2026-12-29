import { useState } from 'react';

const THEME_STORAGE_KEY = 'portfolio-theme';

export function useThemePreference() {
    const [isLightTheme, setIsLightTheme] = useState(() => {
        try {
            return window.localStorage.getItem(THEME_STORAGE_KEY) === 'light';
        } catch {
            return false;
        }
    });

    const toggleTheme = () => {
        const nextIsLightTheme = !isLightTheme;

        setIsLightTheme(nextIsLightTheme);

        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, nextIsLightTheme ? 'light' : 'dark');
        } catch {
            // Переключение темы работает и при недоступном хранилище.
        }
    };

    return { isLightTheme, toggleTheme };
}
