import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROJECTS } from '../../data/projects'
import { useModalContext } from '../../context/ModalContext'

gsap.registerPlugin(ScrollTrigger)

/**
 * Projects section — Alternating Vertical Scroll.
 * - Split layout: Image and Content alternate left/right.
 * - Cards animate into the center from alternating sides mapping to scroll.
 * - Section is NOT pinned; user can continuously scroll down.
 */
export default function Projects() {
    const { openModal } = useModalContext()
    const sectionRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.project-card-frame')

            cards.forEach((card, i) => {
                // Determine direction based on index (even/odd)
                const isEven = i % 2 === 0
                const xOffset = isEven ? -200 : 200 // Alternate left and right entrance

                // Initial state
                gsap.set(card, { opacity: 0, x: xOffset, scale: 0.9 })

                // Animate to center on scroll
                gsap.to(card, {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 90%",  // Start animating when card enters viewport
                        end: "top 40%",    // Finish animating when card is somewhat centered
                        scrub: 1.2,        // Not too slow, not too fast
                    }
                })
            })

        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="section-wrap" id="projects" ref={sectionRef} style={{ padding: '4rem 0', background: 'transparent' }}>
            <div className="section-inner" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                <div className="section-head" style={{ marginBottom: '2rem', flexShrink: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <span className="section-num">03</span>
                    <h2 className="section-heading">
                        SELECTED <span>PROJECTS</span>
                    </h2>
                </div>

                <div className="projects-vertical-viewport">
                    {PROJECTS.map((proj, i) => {
                        const isEven = i % 2 === 0;
                        return (
                            <div
                                key={proj.id}
                                className={`project-card-frame ${!isEven ? 'reverse' : ''}`}
                                onClick={() => openModal(proj.id)}
                            >
                                {/* Image Box */}
                                <div className="proj-frame-img">
                                    <div className="proj-frame-img-inner">
                                        <span>{proj.title} PREVIEW</span>
                                    </div>
                                </div>

                                {/* Content & Tech Tags */}
                                <div className="proj-frame-content">
                                    <div>
                                        <div className="proj-frame-num">{proj.num}</div>
                                        <h3 className="proj-frame-title">{proj.title}</h3>
                                    </div>

                                    <p className="proj-frame-meta">{proj.meta}</p>

                                    <div className="proj-frame-badges">
                                        {proj.badges.map((b, idx) => (
                                            <span key={`${b.label}-${idx}`} className="proj-frame-badge">
                                                {b.label}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

            </div>
        </section>
    )
}
