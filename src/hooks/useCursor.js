import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * Premium GSAP Cursor Hook.
 * - Smooth lerped movement (no choppiness).
 * - Morphing states for links and text inputs.
 * - Expert-level performance and feel.
 */
export function useCursor() {
    const curRef = useRef(null)
    const cHRef = useRef(null)
    const cVRef = useRef(null)

    useEffect(() => {
        const isMouse = window.matchMedia('(hover:hover)').matches
        if (!isMouse) return

        const cur = curRef.current
        const cH = cHRef.current
        const cV = cVRef.current

        // Precision GSAP setter for the cursor (uses quickSetter for 60fps+)
        const xTo = gsap.quickTo(cur, "left", { duration: 0.15, ease: "power3" })
        const yTo = gsap.quickTo(cur, "top", { duration: 0.15, ease: "power3" })

        // Update CSS vars for dot-grid spotlight
        const root = document.documentElement
        const onMove = e => {
            xTo(e.clientX)
            yTo(e.clientY)
            if (cH) cH.style.top = e.clientY + 'px'
            if (cV) cV.style.left = e.clientX + 'px'
            root.style.setProperty('--mx', e.clientX + 'px')
            root.style.setProperty('--my', e.clientY + 'px')
        }
        window.addEventListener('mousemove', onMove)

        const onHov = () => {
            gsap.to(cur, { scale: 2.2, borderRadius: '50%', backgroundColor: 'transparent', border: '1px solid #0096ff', duration: 0.3 })
        }
        const offHov = () => {
            gsap.to(cur, { scale: 1, borderRadius: '0', backgroundColor: 'transparent', border: '2px solid #0096ff', duration: 0.3 })
        }
        const onText = () => {
            gsap.to(cur, { width: 2, height: 26, scaleY: 1.2, backgroundColor: 'var(--red)', border: 'none', duration: 0.25 })
        }
        const offText = () => {
            gsap.to(cur, { width: 18, height: 18, scaleY: 1, backgroundColor: 'transparent', border: '2px solid #0096ff', duration: 0.25 })
        }

        const updateListeners = () => {
            document.querySelectorAll('a, button, [role=button]').forEach(el => {
                el.addEventListener('mouseenter', onHov)
                el.addEventListener('mouseleave', offHov)
            })
            document.querySelectorAll('input, textarea').forEach(el => {
                el.addEventListener('mouseenter', onText)
                el.addEventListener('mouseleave', offText)
            })
        }
        updateListeners()

        // MutationObserver to catch dynamic elements (like Modal buttons)
        const mo = new MutationObserver(updateListeners)
        mo.observe(document.body, { childList: true, subtree: true })

        return () => {
            window.removeEventListener('mousemove', onMove)
            mo.disconnect()
        }
    }, [])

    return { curRef, cHRef, cVRef }
}
