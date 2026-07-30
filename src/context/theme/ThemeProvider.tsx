import { type PropsWithChildren,useEffect, useState } from "react";

import { type Theme, ThemeContext } from "./ThemeContext";

export function ThemeProvider({children}: PropsWithChildren) {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])
  
  const toggleTheme = () => {
    // dark mode disabled
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}