import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROJECTS, PROJECT_CATEGORIES } from '../../data/projects'
import { useModalContext } from '../../context/ModalContext'

gsap.registerPlugin(ScrollTrigger)

/**
 * Clearly labeled conceptual architectural visual — never presented as a fabricated screenshot.
 */
function ProjectConceptualVisual({ type }) {
    const visuals = {
        insight360: (
            <div className="proj-concept-canvas">
                <div className="concept-kpi-row">
                    <div className="concept-kpi"><span>DOMAINS</span><strong>9</strong></div>
                    <div className="concept-kpi"><span>FORECAST</span><strong>ARIMA / ML</strong></div>
                    <div className="concept-kpi"><span>CLUSTERS</span><strong>K-MEANS</strong></div>
                </div>
                <svg viewBox="0 0 280 95" className="concept-chart-svg" aria-hidden="true">
                    <defs>
                        <linearGradient id="area360" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#0096ff" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#0096ff" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <path d="M10 78 L55 62 L100 66 L145 42 L190 48 L235 24 L270 16 L270 90 L10 90 Z" fill="url(#area360)" />
                    <path d="M10 78 L55 62 L100 66 L145 42 L190 48 L235 24 L270 16" fill="none" stroke="#0096ff" strokeWidth="2.5" />
                    <path d="M190 48 L235 24 L270 16" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeDasharray="4 4" />
                    <circle cx="145" cy="42" r="4" fill="#E63946" />
                    <circle cx="235" cy="24" r="4" fill="#22c55e" />
                </svg>
                <div className="concept-pill-row">
                    <span>Automated EDA</span>
                    <span>Anomaly Alerts</span>
                    <span>Gemini AI Chat</span>
                </div>
            </div>
        ),
        research: (
            <div className="proj-concept-canvas">
                <div className="concept-flow-stack">
                    <div className="concept-node">Company Input → FastAPI</div>
                    <div className="concept-node accent">Web Crawlers &amp; Serper.dev Search</div>
                    <div className="concept-node">OpenRouter LLM Synthesis → ReportLab PDF</div>
                </div>
            </div>
        ),
        scraper: (
            <div className="proj-concept-canvas">
                <div className="concept-kpi-row">
                    <div className="concept-kpi"><span>EXTRACT</span><strong>Selenium</strong></div>
                    <div className="concept-kpi"><span>NLP</span><strong>VADER</strong></div>
                    <div className="concept-kpi"><span>STORE</span><strong>MongoDB</strong></div>
                </div>
                <div className="concept-bars" aria-hidden="true">
                    <div className="concept-bar"><span style={{ width: '74%', background: '#22c55e' }} /></div>
                    <div className="concept-bar"><span style={{ width: '48%', background: '#0096ff' }} /></div>
                    <div className="concept-bar"><span style={{ width: '26%', background: '#E63946' }} /></div>
                </div>
            </div>
        ),
        sensor: (
            <div className="proj-concept-canvas">
                <div className="concept-kpi-row">
                    <div className="concept-kpi"><span>POINTS</span><strong>500K+</strong></div>
                    <div className="concept-kpi"><span>ACCURACY</span><strong>~90%</strong></div>
                    <div className="concept-kpi"><span>FALSE POS</span><strong>-50%</strong></div>
                </div>
                <svg viewBox="0 0 280 75" className="concept-chart-svg" aria-hidden="true">
                    <path d="M10 45 L45 42 L80 48 L115 18 L150 44 L185 41 L220 22 L255 43 L270 40" fill="none" stroke="#0096ff" strokeWidth="2.2" />
                    <circle cx="115" cy="18" r="5" fill="#E63946" />
                    <circle cx="220" cy="22" r="5" fill="#E63946" />
                </svg>
            </div>
        ),
        recruitment: (
            <div className="proj-concept-canvas">
                <div className="concept-flow-stack">
                    <div className="concept-node">Resume Parser Agent</div>
                    <div className="concept-node accent">Phidata Multi-Agent Scoring (75%)</div>
                    <div className="concept-node">Automated Email &amp; Zoom Scheduler</div>
                </div>
            </div>
        ),
        weather: (
            <div className="proj-concept-canvas">
                <div className="concept-flow-stack">
                    <div className="concept-node">Open-Meteo Live Feed</div>
                    <div className="concept-node accent">FastAPI + Pandas Climate Engine</div>
                    <div className="concept-node">Multi-City Heatmaps &amp; Alerts</div>
                </div>
            </div>
        ),
    }

    return (
        <div className="proj-frame-img-inner conceptual">
            <span className="concept-label-badge">CONCEPTUAL ILLUSTRATION</span>
            {visuals[type] || visuals.insight360}
        </div>
    )
}

/**
 * Projects section — Category filtering, flagship highlight, conceptual illustrations,
 * GitHub/Live Demo links, and Case Study modals.
 */
export default function Projects() {
    const { openModal } = useModalContext()
    const sectionRef = useRef(null)
    const [activeCategory, setActiveCategory] = useState('All Projects')

    const filteredProjects = activeCategory === 'All Projects'
        ? PROJECTS
        : PROJECTS.filter(p => p.categories.includes(activeCategory))

    useEffect(() => {
        if (!sectionRef.current) return
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.project-card-frame')
            gsap.fromTo(cards,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.08,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [activeCategory])

    return (
        <section className="section-wrap" id="projects" ref={sectionRef} style={{ padding: '4rem 0', background: 'transparent' }}>
            <div className="section-inner" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div className="section-head" style={{ marginBottom: '1.5rem', flexShrink: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <span className="section-num">03</span>
                    <h2 className="section-heading">
                        FEATURED <span>PROJECTS</span>
                    </h2>
                    <p className="section-sub">
                        Prioritized across Data Analytics, Business Intelligence, Artificial Intelligence, Machine Learning, and Backend Engineering.
                    </p>
                </div>

                {/* Category Filters */}
                <div className="project-filters" role="tablist" aria-label="Filter projects by category">
                    {PROJECT_CATEGORIES.map(category => (
                        <button
                            key={category}
                            type="button"
                            role="tab"
                            aria-selected={activeCategory === category}
                            className={`project-filter-btn${activeCategory === category ? ' active' : ''}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="projects-vertical-viewport">
                    {filteredProjects.map((proj, i) => {
                        const isEven = i % 2 === 0
                        return (
                            <article
                                key={proj.id}
                                className={`project-card-frame${!isEven ? ' reverse' : ''}${proj.flagship ? ' flagship' : ''}`}
                                onClick={() => openModal(proj.id)}
                            >
                                {/* Conceptual Visual Panel */}
                                <div className="proj-frame-img">
                                    <ProjectConceptualVisual type={proj.illustrationType} />
                                </div>

                                {/* Content & Actions */}
                                <div className="proj-frame-content">
                                    <div className="proj-frame-top-meta">
                                        <span className="proj-frame-num">{proj.num}</span>
                                        <span className="proj-frame-duration">{proj.duration}</span>
                                    </div>

                                    <h3 className="proj-frame-title">{proj.title}</h3>
                                    {proj.subtitle && (
                                        <p className="proj-frame-subtitle">{proj.subtitle}</p>
                                    )}

                                    <p className="proj-frame-meta">{proj.meta}</p>

                                    <div className="proj-frame-badges">
                                        {proj.techStack.map((tech, idx) => (
                                            <span key={`${tech}-${idx}`} className="proj-frame-badge">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="proj-frame-actions" onClick={e => e.stopPropagation()}>
                                        <button
                                            type="button"
                                            className="proj-action-btn primary"
                                            onClick={() => openModal(proj.id)}
                                        >
                                            Case Study ↗
                                        </button>
                                        {proj.githubUrl && (
                                            <a
                                                href={proj.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="proj-action-btn"
                                            >
                                                View GitHub ↗
                                            </a>
                                        )}
                                        {proj.liveUrl && (
                                            <a
                                                href={proj.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="proj-action-btn live"
                                            >
                                                Live Demo ↗
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
