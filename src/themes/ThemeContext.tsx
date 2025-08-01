// src/themes/ThemeContext.tsx

import React, { createContext, useContext, useState, useEffect } from 'react';
import { themes } from './themeStyles';

type ThemeName = keyof typeof themes;
type ThemeType = typeof themes[ThemeName];

interface ThemeContextType {
  themeName: ThemeName;
  toggleTheme: (name: ThemeName) => void;
  theme: ThemeType;
  isTransitioning: boolean;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProviderWrapper: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  const [themeName, setThemeName] = useState<ThemeName>('theme1');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const toggleTheme = (name: ThemeName) => {
    setThemeName(name);
    localStorage.setItem('themeName', name); // Save only when user changes
  };

  const theme = themes[themeName];

    // Clear themeName from localStorage on every reload
  useEffect(() => {
    localStorage.removeItem('themeName');
  }, []);

  useEffect(() => {
    setIsTransitioning(true);
    const timeout = setTimeout(() => setIsTransitioning(false), 400);
    return () => clearTimeout(timeout);
  }, [themeName]);

  return (
    <ThemeContext.Provider value={{ themeName, toggleTheme, theme, isTransitioning }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProviderWrapper');
  return ctx;
};