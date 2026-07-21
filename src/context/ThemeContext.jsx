import { createContext, useContext } from 'react'
import { useTheme } from '../hooks/useTheme'

const ThemeContext = createContext(null)

/**
 * Provides `theme` ('dark' | 'light') and `toggleTheme` to the subtree.
 */
export function ThemeProvider({ children }) {
    const value = useTheme()
    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

/**
 * @returns {{ theme: string, toggleTheme: () => void }}
 */
export function useThemeContext() {
    const ctx = useContext(ThemeContext)
    if (!ctx) throw new Error('useThemeContext must be used inside <ThemeProvider>')
    return ctx
}
