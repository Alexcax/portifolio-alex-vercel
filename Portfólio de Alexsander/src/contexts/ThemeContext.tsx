import { createContext, useState, useEffect, type ReactNode } from 'react'
export const ThemeContext = createContext({ light: false, toggle: () => {} })
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [light, setLight] = useState(() => localStorage.getItem('portfolio-theme') === 'light')
  useEffect(() => { localStorage.setItem('portfolio-theme', light ? 'light' : 'dark') }, [light])
  return <ThemeContext.Provider value={{ light, toggle: () => setLight(v => !v) }}>{children}</ThemeContext.Provider>
}