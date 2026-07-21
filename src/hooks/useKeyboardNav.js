import { useEffect } from 'react'
import { SECTION_IDS } from '../data/sectionIds'
import { scrollToId } from '../utils/scroll'

/**
 * Handles j/k / ArrowDown/ArrowUp keyboard navigation between sections.
 * ESC closes the currently open modal (if any).
 *
 * @param {string|null} openModalId  - id of the currently open modal, or null
 * @param {Function}    closeModal   - callback to close the modal
 */
export function useKeyboardNav(openModalId, closeModal) {
    useEffect(() => {
        const getCurrentSection = () => {
            let current = SECTION_IDS[0]
            SECTION_IDS.forEach(id => {
                const el = document.getElementById(id)
                if (el && el.getBoundingClientRect().top <= 120) current = id
            })
            return current
        }

        const handler = e => {
            // ESC → close modal
            if (e.key === 'Escape' && openModalId) {
                closeModal()
                return
            }

            // Don't hijack typing in form fields
            const tag = document.activeElement?.tagName
            if (tag === 'INPUT' || tag === 'TEXTAREA') return

            if (e.key === 'j' || e.key === 'J' || e.key === 'ArrowDown') {
                e.preventDefault()
                const cur = getCurrentSection()
                const idx = SECTION_IDS.indexOf(cur)
                const next = SECTION_IDS[Math.min(idx + 1, SECTION_IDS.length - 1)]
                scrollToId(next)
            }

            if (e.key === 'k' || e.key === 'K' || e.key === 'ArrowUp') {
                e.preventDefault()
                const cur = getCurrentSection()
                const idx = SECTION_IDS.indexOf(cur)
                const prev = SECTION_IDS[Math.max(idx - 1, 0)]
                scrollToId(prev)
            }
        }

        document.addEventListener('keydown', handler)
        return () => document.removeEventListener('keydown', handler)
    }, [openModalId, closeModal])
}
