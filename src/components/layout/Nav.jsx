import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { NAV_ITEMS } from '../../data/sectionIds'
import { scrollToHref } from '../../utils/scroll'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useThemeContext } from '../../context/ThemeContext'

/**
 * Premium Floating Navigation Bar.
 * - Fluid morphing pill cursor across all nav items + theme button.
 * - Handles cross-page navigation back to home sections.
 */
export default function Nav() {
    const { theme, toggleTheme } = useThemeContext()
    const activeId = useActiveSection()
    const { pathname } = useLocation()
    const navigate = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)
    const [hidden, setHidden] = useState(false)
    const [lastScroll, setLastScroll] = useState(0)

    const pillRef = useRef(null)
    const centerRef = useRef(null)
    const themeBtnRef = useRef(null)

    // ── Fixed Nav (No longer hides on scroll) ──
    // Scroll hide logic removed per request

    // ── Fluid pill ──
    useEffect(() => {
        const pill = pillRef.current
        const container = centerRef.current
        if (!pill || !container) return

        let hideTimer = null

        const movePillTo = (el) => {
            clearTimeout(hideTimer)
            container.querySelectorAll('.pill-over').forEach(e => e.classList.remove('pill-over'))
            el.classList.add('pill-over')

            const cRect = container.getBoundingClientRect()
            const eRect = el.getBoundingClientRect()
            const padX = 14, padY = 7

            gsap.killTweensOf(pill)
            gsap.to(pill, {
                x: eRect.left - cRect.left - padX,
                y: eRect.top - cRect.top - padY,
                width: eRect.width + padX * 2,
                height: eRect.height + padY * 2,
                opacity: 1,
                scale: 1,
                duration: 0.38,
                ease: 'power3.out'
            })
        }

        const scheduledHide = () => {
            hideTimer = setTimeout(() => {
                container.querySelectorAll('.pill-over').forEach(e => e.classList.remove('pill-over'))
                gsap.killTweensOf(pill)
                gsap.to(pill, { opacity: 0, scale: 0.9, duration: 0.2, ease: 'power2.in' })
            }, 60)
        }

        const links = container.querySelectorAll('.nav-links a')
        links.forEach(link => {
            link.addEventListener('mouseenter', () => movePillTo(link))
        })

        const themeBtn = themeBtnRef.current
        if (themeBtn) {
            themeBtn.addEventListener('mouseenter', () => movePillTo(themeBtn))
        }

        container.addEventListener('mouseleave', scheduledHide)
        container.addEventListener('mouseenter', () => clearTimeout(hideTimer))

        return () => {
            links.forEach(link => link.removeEventListener('mouseenter', () => movePillTo(link)))
            if (themeBtn) themeBtn.removeEventListener('mouseenter', () => movePillTo(themeBtn))
            container.removeEventListener('mouseleave', scheduledHide)
            container.removeEventListener('mouseenter', () => clearTimeout(hideTimer))
            clearTimeout(hideTimer)
        }
    }, [pathname]) // Re-bind on route change

    const handleLink = (e, href) => {
        if (pathname === '/') {
            scrollToHref(e, href)
        } else {
            // e.preventDefault() is implicitly not called if we want normal navigation,
            // but scrollToHref calls it. So we handle it here:
            e.preventDefault()
            navigate('/' + href)
            // Note: Router will handle the scroll to anchor if we use HashRouter or similar,
            // but here we might need a timeout or a side effect in App/Shell.
            // For now, simplify: navigate back to base.
        }
        setMenuOpen(false)
    }

    const isHome = pathname === '/'

    return (
        <>
            <nav id="main-nav" className={`${hidden ? 'nav-hidden' : ''}`} style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', background: 'rgba(5, 5, 5, 0.4)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <Link
                        to="/"
                        className="nav-logo-wrap"
                        onClick={e => isHome && handleLink(e, '#hero')}
                    >
                        <img
                            src="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><defs><linearGradient id=%22g%22 x1=%220%%22 y1=%220%%22 x2=%22100%%22 y2=%22100%%22><stop offset=%220%%22 stop-color=%22%230096FF%22/><stop offset=%22100%%22 stop-color=%22%23E63946%22/></linearGradient></defs><rect width=%22100%22 height=%22100%22 fill=%22url(%23g)%22/><text y=%2250%%22 x=%2250%%22 text-anchor=%22middle%22 dominant-baseline=%22central%22 font-size=%2255%22 font-weight=%22900%22 font-family=%22Unbounded%22 fill=%22white%22>PS</text></svg>"
                            className="nav-logo-img"
                            alt="PS Logo"
                        />
                    </Link>
                    <div className="nav-tag" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <div className="nav-tag-dot" style={{ background: '#22c55e', boxShadow: '0 0 10px #22c55e', animation: 'pulseLight 2s infinite' }} />
                        <span style={{ color: '#fff', fontWeight: '600' }}>Open for AI & Backend Opportunities</span>
                    </div>
                </div>

                <div className="nav-center" ref={centerRef}>
                    <div id="nav-pill" ref={pillRef} />
                    <ul className="nav-links">
                        {NAV_ITEMS.map(({ href, label }) => (
                            <li key={href}>
                                <a
                                    href={href}
                                    className={isHome && activeId === href.slice(1) ? 'active' : ''}
                                    onClick={e => handleLink(e, href)}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <button
                        ref={themeBtnRef}
                        className="theme-btn"
                        onClick={toggleTheme}
                        aria-label="Toggle Theme"
                    >
                        {theme === 'dark' ? (
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="18.36" x2="5.64" y2="16.96" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>
                        ) : (
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
                        )}
                    </button>
                </div>

                <button
                    className={`nav-hamburger${menuOpen ? ' open' : ''}`}
                    onClick={() => setMenuOpen(o => !o)}
                >
                    <span /><span /><span />
                </button>
            </nav>

            <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
                {NAV_ITEMS.map(({ href, label }) => (
                    <a key={href} href={href} onClick={e => handleLink(e, href)}>
                        {label}
                    </a>
                ))}
            </div>
        </>
    )
}
