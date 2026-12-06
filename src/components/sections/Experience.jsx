import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EXPERIENCE } from '../../data/experience.jsx'

gsap.registerPlugin(ScrollTrigger)

/**
 * Experience section — Modern Vertical Timeline with Glowing Progress.
 */
export default function Experience() {
    const sectionRef = useRef(null)
    const progressRef = useRef(null)

    useEffect(() => {
        if (!sectionRef.current) return

        const ctx = gsap.context(() => {
            gsap.to(progressRef.current, {
                height: '100%',
                ease: 'none',
                scrollTrigger: {
                    trigger: '.exp-container',
                    start: 'top 30%',
                    end: 'bottom 50%',
                    scrub: true,
                }
            })

            const items = gsap.utils.toArray('.exp-item')
            items.forEach((item, idx) => {
                gsap.to(item, {
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 60%',
                        end: 'bottom 40%',
                        onEnter: () => item.classList.add('active'),
                        onEnterBack: () => item.classList.add('active'),
                        onLeave: () => item.classList.remove('active'),
                        onLeaveBack: () => item.classList.remove('active'),
                    }
                })

                gsap.from(item.querySelector('.exp-content'), {
                    x: idx % 2 === 0 ? 50 : -50,
                    opacity: 0,
                    duration: 0.9,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 90%',
                        once: true,
                    }
                })
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <div className="section-wrap exp-section-bg" id="experience" ref={sectionRef}>
            <div className="section-inner">
                <div className="section-head rev">
                    <span className="section-num">04</span>
                    <h2 className="section-heading">
                        PROFESSIONAL <span>EXPERIENCE</span>
                    </h2>
                </div>

                <div className="exp-container">
                    <div className="exp-timeline-line"></div>
                    <div className="exp-timeline-progress" ref={progressRef}></div>

                    <div className="exp-timeline-items">
                        {EXPERIENCE.map((item, idx) => (
                            <div key={idx} className="exp-item">
                                <div className="exp-dot"></div>
                                <div className="exp-content">
                                    <div className="exp-meta-row">
                                        <span className="exp-period">{item.period}</span>
                                        {item.employmentType && (
                                            <span className="exp-type-badge">{item.employmentType}</span>
                                        )}
                                    </div>
                                    <h3 className="exp-role">{item.role}</h3>
                                    <span className="exp-company">{item.company}</span>

                                    <ul className="exp-points">
                                        {item.points.map((pt, i) => (
                                            <li key={i}>{pt}</li>
                                        ))}
                                    </ul>

                                    {item.badges && (
                                        <div className="proj-badges" style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                            {item.badges.map((b, bIdx) => (
                                                <span key={bIdx} className={`badge ${b.cls || ''}`}>
                                                    {b.label}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
