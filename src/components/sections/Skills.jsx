import { useRef } from 'react'
import { SKILL_GROUPS, AI_STACK_GROUPS } from '../../data/skills'
import { useThemeContext } from '../../context/ThemeContext'

/**
 * Premium Glassy Tech Pill.
 */
function TechPill({ tech, theme }) {
    const showImg = tech.icon
    const imgStyle = showImg && tech.invert
        ? { filter: theme === 'dark' ? 'invert(1) brightness(1.8)' : 'none' }
        : {}

    return (
        <div className="tech-pill">
            {showImg ? (
                <img className="tech-pill-icon" src={tech.icon} alt={tech.name} loading="lazy" style={imgStyle} />
            ) : (
                <span className="tech-pill-fallback" style={{ color: tech.color || 'var(--red)' }}>
                    {tech.letter || tech.name.slice(0, 2).toUpperCase()}
                </span>
            )}
            <span className="tech-pill-name">{tech.name}</span>
        </div>
    )
}

/**
 * Modern Skills Section — Continuous Infinite Marquee.
 * - Glassy aesthetic.
 * - Side-faded/misted edges.
 * - CSS-driven continuous animation.
 */
export default function Skills() {
    const { theme } = useThemeContext()
    const containerRef = useRef(null)

    // Flatten all skills and divide into 3 rows for a dense view
    const allSkills = [...SKILL_GROUPS.flatMap(g => g.techs), ...AI_STACK_GROUPS.flatMap(g => g.techs)]

    // Sort slightly so rows look balanced
    const row1 = allSkills.slice(0, Math.ceil(allSkills.length / 3))
    const row2 = allSkills.slice(Math.ceil(allSkills.length / 3), Math.ceil(2 * allSkills.length / 3))
    const row3 = allSkills.slice(Math.ceil(2 * allSkills.length / 3))

    return (
        <section className="section-wrap" id="skills" ref={containerRef}>
            <div className="section-inner">
                <div className="section-head">
                    <span className="section-num">02</span>
                    <h2 className="section-heading">
                        MY <span>TECH STACK</span>
                    </h2>
                </div>

                <div className="skills-pills-container">
                    {/* Row 1: Left */}
                    <div className="pill-row row-left">
                        {[...row1, ...row1, ...row1].map((tech, i) => (
                            <TechPill key={`r1-${i}`} tech={tech} theme={theme} />
                        ))}
                    </div>
                    {/* Row 2: Right */}
                    <div className="pill-row row-right">
                        {[...row2, ...row2, ...row2].map((tech, i) => (
                            <TechPill key={`r2-${i}`} tech={tech} theme={theme} />
                        ))}
                    </div>
                    {/* Row 3: Left */}
                    <div className="pill-row row-left">
                        {[...row3, ...row3, ...row3].map((tech, i) => (
                            <TechPill key={`r3-${i}`} tech={tech} theme={theme} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
