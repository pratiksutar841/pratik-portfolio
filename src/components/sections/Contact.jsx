import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

import { SOCIAL_LINKS } from '../../data/socialLinks'

const CONTACT_PLATFORMS = SOCIAL_LINKS.filter(link =>
    ['Gmail', 'LinkedIn', 'WhatsApp', 'Instagram', 'Facebook'].includes(link.label)
)

/**
 * Contact section — social links on the left, contact form on the right.
 * Now using original brand icons for all platforms.
 */
export default function Contact() {
    const [btnState, setBtnState] = useState('idle')
    const sectionRef = useRef(null)

    const handleSubmit = () => {
        if (btnState !== 'idle') return
        setBtnState('sending')
        setTimeout(() => setBtnState('sent'), 1500)
    }

    const btnLabel =
        btnState === 'sending' ? 'SENDING...'
            : btnState === 'sent' ? 'SENT ✓'
                : 'SEND MESSAGE →'

    const btnStyle = btnState === 'sent'
        ? { borderColor: '#4ade80', color: '#4ade80' }
        : {}

    useEffect(() => {
        if (!sectionRef.current) return

        const elements = sectionRef.current.querySelectorAll('.rev-target')

        gsap.fromTo(elements,
            { opacity: 0, y: 50, scale: 0.96 },
            {
                opacity: 1, y: 0, scale: 1,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 105%',
                    end: 'top 75%',
                    scrub: 1.2,
                }
            }
        )
    }, [])

    return (
        <div className="section-wrap contact-section-bg" id="contact" ref={sectionRef}>
            <div className="section-inner">

                <div className="section-head rev-target">
                    <span className="section-num">08</span>
                    <h2 className="section-heading">
                        LET'S <span>CONNECT</span>
                    </h2>
                </div>

                <div className="contact-brutal rev-target">

                    <div className="contact-b-left">
                        <h3>
                            GOT A PROJECT<br /><span>IN MIND?</span>
                        </h3>
                        <p>
                            Open to new opportunities, interesting engineering problems,
                            and conversations about scale.
                        </p>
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
                        <div className="cf-brutal">
                            <div className="cf-b-field">
                                <label className="cf-b-label">Your Name</label>
                                <input
                                    type="text"
                                    className="cf-b-input"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="cf-b-field">
                                <label className="cf-b-label">Email Address</label>
                                <input
                                    type="email"
                                    className="cf-b-input"
                                    placeholder="john@example.com"
                                />
                            </div>
                            <div className="cf-b-field">
                                <label className="cf-b-label">Message</label>
                                <textarea
                                    className="cf-b-ta"
                                    placeholder="Tell me about your project..."
                                />
                            </div>
                            <button
                                id="cf-submit"
                                className="cf-b-submit"
                                style={btnStyle}
                                onClick={handleSubmit}
                            >
                                {btnLabel}
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
