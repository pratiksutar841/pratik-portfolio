import { useState, useEffect } from 'react'

/**
 * Tracks which section id is currently in the viewport centre.
 * Uses IntersectionObserver with a centre-biased rootMargin so only the
 * section occupying the middle ~5% of the screen is considered "active".
 */
export function useActiveSection() {
    const [activeId, setActiveId] = useState('hero')

    useEffect(() => {
        const sections = document.querySelectorAll('section[id], div[id]')

        const obs = new IntersectionObserver(
            entries => {
                entries.forEach(e => {
                    if (e.isIntersecting) setActiveId(e.target.id)
                })
            },
            { rootMargin: '-40% 0px -55% 0px' }
        )

        sections.forEach(s => obs.observe(s))
        return () => obs.disconnect()
    }, [])

    return activeId
}
