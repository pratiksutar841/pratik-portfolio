import { Link } from 'react-router-dom'
import { SOCIAL_LINKS } from '../../data/socialLinks'

/**
 * Multi-column Card Footer.
 */
export default function Footer() {
    const SOCIALS = SOCIAL_LINKS.filter(link =>
        ['GitHub', 'LinkedIn', 'Gmail', 'WhatsApp'].includes(link.label)
    )

    return (
        <footer>
            <div className="f-card">
                {/* Brand Side */}
                <div className="f-left">
                    <Link to="/" className="f-logo">PRATIK</Link>
                    <p className="f-desc">
                        Computer Science graduate focused on Data Analytics, Business Intelligence,
                        Data Quality, Data Engineering, and AI-Powered Analytical Solutions.
                        Transforming raw datasets into measurable business value for UAE and global teams.
                    </p>
                </div>

                {/* Vertical Link Columns */}
                <div className="f-columns">
                    <div className="f-col">
                        <h4>Profile</h4>
                        <ul>
                            <li><a href="#hero">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#skills">Skills</a></li>
                            <li><a href="#experience">Experience</a></li>
                        </ul>
                    </div>

                    <div className="f-col">
                        <h4>Portfolio</h4>
                        <ul>
                            <li><a href="#projects">Projects</a></li>
                            <li><a href="#credentials">Credentials</a></li>
                            <li><a href="#resume">Resume</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="f-col">
                        <h4>Connect</h4>
                        <ul>
                            {SOCIALS.map(s => (
                                <li key={s.label}>
                                    <a
                                        href={s.href}
                                        target={s.href.startsWith('http') ? '_blank' : undefined}
                                        rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                                    >
                                        {s.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="f-col">
                        <h4>Legal</h4>
                        <ul>
                            <li><Link to="/privacy">Privacy Policy</Link></li>
                            <li><Link to="/terms">Terms &amp; Conditions</Link></li>
                        </ul>

                        <div className="f-dmca">
                            <div className="dmca-badge">DMCA PROTECTED</div>
                            <p className="f-legal-note">
                                This site is protected. Read our <Link to="/privacy">Privacy Policy</Link> &amp; <Link to="/terms">Terms</Link>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="f-bottom">
                <div className="f-copy">
                    © 2026 PRATIK SUTAR. ALL RIGHTS RESERVED.
                </div>

                <div className="f-socials">
                    {SOCIALS.map(link => (
                        <a
                            key={link.label}
                            href={link.href}
                            target={link.href.startsWith('http') ? '_blank' : undefined}
                            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="f-social-link"
                            title={link.label}
                            aria-label={link.label}
                        >
                            <img
                                src={link.icon}
                                alt={link.label}
                                style={{
                                    width: '18px',
                                    height: '18px',
                                    filter: link.invert ? 'var(--gh-filter)' : 'none'
                                }}
                            />
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    )
}
