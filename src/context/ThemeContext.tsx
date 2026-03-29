import React, { createContext, useState, useEffect, ReactNode } from "react";

// 1. Define the Themes
export type Theme = "nude" | "midnight" | "emerald";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

// 2. Create the Context
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 3. Define the Provider
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  // Read saved theme from localStorage, or default to 'nude'
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("app-theme");
    return (saved as Theme) || "nude";
  });

  // Persist theme to localStorage and apply class to document
  useEffect(() => {
    localStorage.setItem("app-theme", theme);
    // Explicitly update document class for global styling
    document.body.className = `theme-${theme}`;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {/* 
        The implementation specification asks for a wrapper div as well.
        However, since I'm applying the class to the body for a more global effect, 
        I'll keep both for safety in case some styles depend on the wrapper.
      */}
      <div className={`theme-${theme} min-h-screen`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
