import React, { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Nav from '../layout/Nav'
import Footer from '../layout/Footer'
import Cursor from '../ui/Cursor'
import ScrollProgress from '../ui/ScrollProgress'
import GoTop from '../ui/GoTop'

/**
 * Higher order component style for the Legal Pages to ensure theme and logic are identical
 * to the main portfolio.
 */
export default function LegalPage({ title, lastUpdated, children }) {
    const { pathname } = useLocation()

    useEffect(() => {
        // Scroll to top on route change
        window.scrollTo(0, 0)
    }, [pathname])

    return (
        <div className="legal-page-root">
            <ScrollProgress />
            <Cursor />
            <GoTop />
            <Nav />

            <div className="section-wrap legal-wrap">
                <div className="section-inner">
                    <div className="legal-header">
                        <span className="section-num">LEGAL</span>
                        <h1 className="section-heading">
                            {title.split(' ').map((word, i) => (
                                i === title.split(' ').length - 1 ? <span key={i}> {word}</span> : word
                            ))}
                        </h1>
                        <p className="legal-meta">
                            Last updated: <span>{lastUpdated}</span>
                        </p>
                    </div>

                    <div className="legal-content">
                        {children}
                    </div>

                    <div className="legal-bottom-cta">
                        <p>Have questions about these terms?</p>
                        <a href="mailto:pratiksutar841@gmail.com" className="email-link">pratiksutar841@gmail.com</a>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}
