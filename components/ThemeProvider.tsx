'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

type Theme = 'dark' | 'light';

type ThemeContextType = {
  theme: Theme;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: 'dark',
  toggle: () => {},
});

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') as Theme | null;

    const initialTheme: Theme =
      storedTheme === 'light' ? 'light' : 'dark';

    setTheme(initialTheme);

    document.documentElement.classList.toggle(
      'light',
      initialTheme === 'light'
    );
  }, []);

  const toggle = () => {
    setTheme((currentTheme) => {
      const nextTheme: Theme =
        currentTheme === 'dark' ? 'light' : 'dark';

      localStorage.setItem('theme', nextTheme);

      document.documentElement.classList.toggle(
        'light',
        nextTheme === 'light'
      );

      return nextTheme;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);