import { Link } from 'react-router-dom'
import { SOCIAL_LINKS } from '../../data/socialLinks'

/**
 * Premium Multi-column Card Footer.
 * Matches the 'Parth' reference design with a rounded card and organized links.
 */
export default function Footer() {
    const SOCIALS = SOCIAL_LINKS.filter(link =>
        ['GitHub', 'LinkedIn', 'WhatsApp', 'Instagram', 'Facebook'].includes(link.label)
    )

    return (
        <footer>
            <div className="f-card">
                {/* Brand Side */}
                <div className="f-left">
                    <Link to="/" className="f-logo">PRATIK</Link>
                    <p className="f-desc">
                        Building digital experiences that matter, one line of code at a time.
                        Crafting interfaces that feel alive, solving problems that make a difference,
                        and turning ideas into reality. Every pixel has a purpose.
                        Every interaction tells a story.
                    </p>
                </div>

                {/* Vertical Link Columns */}
                <div className="f-columns">
                    {/* General */}
                    <div className="f-col">
                        <h4>General</h4>
                        <ul>
                            <li><a href="#hero">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#skills">Skills</a></li>
                            <li><a href="#experience">Experience</a></li>
                        </ul>
                    </div>

                    {/* About */}
                    <div className="f-col">
                        <h4>Focus</h4>
                        <ul>
                            <li><a href="#projects">Projects</a></li>
                            <li><a href="#activity">Activity</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    {/* Projects / Startup (adapted) */}
                    <div className="f-col">
                        <h4>Social</h4>
                        <ul>
                            {SOCIALS.slice(0, 3).map(s => (
                                <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div className="f-col">
                        <h4>Legal</h4>
                        <ul>
                            <li><Link to="/privacy">Privacy Policy</Link></li>
                            <li><Link to="/terms">Terms & Conditions</Link></li>
                        </ul>

                        <div className="f-dmca">
                            <div className="dmca-badge">DMCA PROTECTED</div>
                            <p className="f-legal-note">
                                This site is protected. Read our <Link to="/privacy">Privacy Policy</Link> & <Link to="/terms">Terms</Link>.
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
                            target="_blank"
                            rel="noopener noreferrer"
                            className="f-social-link"
                            title={link.label}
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
