import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Resume section — Balanced, visible GSAP reveal.
 */
export default function Resume() {
    const sectionRef = useRef(null)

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
                    start: 'top 105%', // Visible pop
                    end: 'top 75%',
                    scrub: 1.2,        // Smooth weighted motion
                }
            }
        )
    }, [])

    return (
        <div className="section-wrap resume-section-bg" id="resume" ref={sectionRef}>
            <div className="section-inner">

                <div className="section-head rev-target">
                    <span className="section-num">07</span>
                    <h2 className="section-heading">
                        GET MY <span>RESUME</span>
                    </h2>
                </div>

                <div className="resume-brutal rev-target">

                    <div className="resume-b-left">
                        <div className="resume-b-title">Resume</div>
                        <p className="resume-b-desc">
                            3+ years of full-stack experience. Clean coder. Systems thinker.
                            Product-minded developer.
                        </p>
                        <div className="resume-meta">
                            <div className="resume-meta-item">
                                Updated<span>March 2026</span>
                            </div>
                            <div className="resume-meta-item">
                                Format<span>PDF · 2pp</span>
                            </div>
                            <div className="resume-meta-item">
                                Language<span>English</span>
                            </div>
                        </div>
                    </div>

                    <div className="resume-b-right">
                        <a href="#" className="dl-brutal">↓ DOWNLOAD RESUME</a>
                    </div>

                </div>
            </div>
        </div>
    )
}
