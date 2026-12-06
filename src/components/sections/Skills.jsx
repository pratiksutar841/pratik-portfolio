import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SKILL_GROUPS } from '../../data/skills'
import { useThemeContext } from '../../context/ThemeContext'

gsap.registerPlugin(ScrollTrigger)

/**
 * Glassy Tech Pill consistent with existing portfolio design.
 */
function TechPill({ tech, theme }) {
    const showImg = Boolean(tech.icon)
    const imgStyle = showImg && tech.invert
        ? { filter: theme === 'dark' ? 'invert(1) brightness(1.8)' : 'none' }
        : {}

    return (
        <div className="tech-pill tech-pill-compact">
            {showImg ? (
                <img className="tech-pill-icon" src={tech.icon} alt={tech.name} loading="lazy" style={imgStyle} />
            ) : (
                <span className="tech-pill-fallback" style={{ color: tech.color || '#0096ff' }}>
                    {tech.letter || tech.name.slice(0, 2).toUpperCase()}
                </span>
            )}
            <span className="tech-pill-name">{tech.name}</span>
        </div>
    )
}

/**
 * Technical Skills Section — Organized into 5 professional categories.
 */
export default function Skills() {
    const { theme } = useThemeContext()
    const containerRef = useRef(null)

    useEffect(() => {
        if (!containerRef.current) return
        const ctx = gsap.context(() => {
            gsap.from('.skill-cat-card', {
                y: 28,
                opacity: 0,
                duration: 0.7,
                stagger: 0.08,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.skills-categories-grid',
                    start: 'top 88%',
                    once: true,
                }
            })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="section-wrap" id="skills" ref={containerRef}>
            <div className="section-inner">
                <div className="section-head">
                    <span className="section-num">02</span>
                    <h2 className="section-heading">
                        TECHNICAL <span>SKILLS</span>
                    </h2>
                </div>

                <div className="skills-categories-grid">
                    {SKILL_GROUPS.map((group) => (
                        <div
                            key={group.num}
                            className="skill-cat-card"
                            style={{ '--cat-accent': group.accent }}
                        >
                            <div className="skill-cat-header">
                                <span className="skill-cat-num">{group.num}</span>
                                <h3 className="skill-cat-title">{group.title}</h3>
                            </div>
                            <div className="skill-cat-pills">
                                {group.techs.map((tech) => (
                                    <TechPill key={tech.name} tech={tech} theme={theme} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
