import { useEffect, useRef } from 'react'

/**
 * Fixed "go to top" button that appears after scrolling 300 px.
 * Smooth-scrolls back to the top when clicked.
 */
export default function GoTop() {
    const ref = useRef(null)

    useEffect(() => {
        const onScroll = () =>
            ref.current?.classList.toggle('visible', window.scrollY > 300)

        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <button
            id="go-top"
            ref={ref}
            aria-label="Go to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
            <span className="gt-label">GO TO TOP</span>
            <span>↑</span>
        </button>
    )
}
