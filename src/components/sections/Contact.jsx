import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SOCIAL_LINKS } from '../../data/socialLinks'

gsap.registerPlugin(ScrollTrigger)

const CONTACT_PLATFORMS = SOCIAL_LINKS.filter(link =>
    ['Gmail', 'LinkedIn', 'GitHub', 'WhatsApp'].includes(link.label)
)

/**
 * Contact section — UAE & international career availability, social channels, and mailto form.
 */
export default function Contact() {
    const [btnState, setBtnState] = useState('idle')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const sectionRef = useRef(null)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!name.trim() || !email.trim() || !message.trim()) {
            setError('Please enter your name, email address, and message.')
            return
        }
        setError('')
        setBtnState('sending')

        const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`)
        const body = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`)
        window.location.href = `mailto:pratiksutar841@gmail.com?subject=${subject}&body=${body}`

        setTimeout(() => setBtnState('sent'), 400)
    }

    const btnLabel =
        btnState === 'sending' ? 'OPENING EMAIL...'
            : btnState === 'sent' ? 'READY IN EMAIL CLIENT ✓'
                : 'SEND MESSAGE →'

    const btnStyle = btnState === 'sent'
        ? { borderColor: '#4ade80', color: '#4ade80' }
        : {}

    useEffect(() => {
        if (!sectionRef.current) return
        const ctx = gsap.context(() => {
            const elements = sectionRef.current.querySelectorAll('.rev-target')
            gsap.fromTo(elements,
                { opacity: 0, y: 40, scale: 0.97 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 90%',
                        once: true,
                    }
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <div className="section-wrap contact-section-bg" id="contact" ref={sectionRef}>
            <div className="section-inner">
                <div className="section-head rev-target">
                    <span className="section-num">09</span>
                    <h2 className="section-heading">
                        LET&apos;S <span>CONNECT</span>
                    </h2>
                </div>

                <div className="contact-brutal rev-target">
                    <div className="contact-b-left">
                        <h3>
                            OPEN TO DATA &amp; ANALYTICS<br /><span>OPPORTUNITIES</span>
                        </h3>
                        <p>
                            Available for Data Analytics, Business Intelligence, Data Quality, Data Operations, Data Engineering, and AI-Powered Analytics roles.
                        </p>

                        <div className="contact-market-badges">
                            <div className="contact-market-item">
                                <span className="contact-market-label">Career Availability</span>
                                <span className="contact-market-val">Open to Data &amp; Analytics Opportunities</span>
                            </div>
                            <div className="contact-market-item">
                                <span className="contact-market-label">Preferred Job Market</span>
                                <span className="contact-market-val">United Arab Emirates (UAE) · Open to Relocation</span>
                            </div>
                            <div className="contact-market-item">
                                <span className="contact-market-label">Direct Email</span>
                                <a href="mailto:pratiksutar841@gmail.com" className="contact-market-link">
                                    pratiksutar841@gmail.com
                                </a>
                            </div>
                        </div>

                        <p className="contact-reply">I reply within 24–48 hours.</p>

                        <div className="contact-icon-row">
                            {CONTACT_PLATFORMS.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="contact-icon-circle"
                                    target={link.href.startsWith('http') ? '_blank' : undefined}
                                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                    title={link.label}
                                    aria-label={link.label}
                                >
                                    <img
                                        src={link.icon}
                                        alt={link.label}
                                        style={{
                                            width: '26px',
                                            height: '26px',
                                            objectFit: 'contain',
                                            filter: link.invert ? 'var(--gh-filter)' : 'none'
                                        }}
                                    />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="contact-b-right">
                        <form className="cf-brutal" onSubmit={handleSubmit} noValidate>
                            <div className="cf-b-field">
                                <label htmlFor="cf-name" className="cf-b-label">Your Name</label>
                                <input
                                    id="cf-name"
                                    type="text"
                                    className="cf-b-input"
                                    placeholder="Your full name"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="cf-b-field">
                                <label htmlFor="cf-email" className="cf-b-label">Email Address</label>
                                <input
                                    id="cf-email"
                                    type="email"
                                    className="cf-b-input"
                                    placeholder="recruiter@company.com"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="cf-b-field">
                                <label htmlFor="cf-message" className="cf-b-label">Message</label>
                                <textarea
                                    id="cf-message"
                                    className="cf-b-ta"
                                    placeholder="Share role details, analytics challenges, or collaboration ideas..."
                                    value={message}
                                    onChange={e => setMessage(e.target.value)}
                                    required
                                />
                            </div>
                            {error && (
                                <p className="cf-error" role="alert">{error}</p>
                            )}
                            <button
                                id="cf-submit"
                                type="submit"
                                className="cf-b-submit"
                                style={btnStyle}
                            >
                                {btnLabel}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
