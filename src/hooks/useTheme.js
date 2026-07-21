import { useState, useEffect } from 'react'

/**
 * Persists the current colour theme ('dark' | 'light') in localStorage and
 * syncs the `data-theme` attribute on <html> so all CSS variables respond.
 */
export function useTheme() {
    const [theme, setTheme] = useState(
        () => localStorage.getItem('kt-theme') || 'dark'
    )

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem('kt-theme', theme)
    }, [theme])

    const toggleTheme = () =>
        setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))

    return { theme, toggleTheme }
}
