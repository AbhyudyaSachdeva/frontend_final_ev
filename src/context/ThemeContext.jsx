import { createContext, useState, useEffect, useCallback, useMemo } from "react";

const ThemeContext = createContext({
  isDark: true,
  toggleTheme: () => {},
});

/** Provides dark/light theme state to the entire app via Context API. */
export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("flicksy-theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    const theme = isDark ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("flicksy-theme", theme);
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const value = useMemo(() => ({ isDark, toggleTheme }), [isDark, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export default ThemeContext;
