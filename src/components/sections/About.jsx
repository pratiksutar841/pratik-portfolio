import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ACHIEVEMENTS = [
    {
        target: 200,
        suffix: '+',
        label: 'Daily Cases Processed',
        source: 'Apidel Technologies · Amazon Operations',
    },
    {
        target: 95,
        suffix: '%',
        label: 'Quality Score',
        source: 'Apidel Technologies · Data Validation',
    },
    {
        target: 50,
        suffix: 'K+',
        label: 'Daily Records Handled',
        source: 'Markytics.AI · Smart Collect 2.0',
    },
    {
        target: 35,
        suffix: '%',
        label: 'SQL Performance Improvement',
        source: 'Markytics.AI · MySQL Optimization',
    },
    {
        target: 9,
        suffix: '',
        label: 'Industry Domains Supported',
        source: 'Insight360 AI · BI & Predictive Platform',
    },
]

/**
 * Counter — animates from 0 to target once when scrolled into view.
 */
function Counter({ target, suffix = '' }) {
    const ref = useRef(null)

    useEffect(() => {
        if (!ref.current) return

        const obj = { val: 0 }
        const st = ScrollTrigger.create({
            trigger: ref.current,
            start: 'top 95%',
            once: true,
            onEnter: () => {
                gsap.to(obj, {
                    val: target,
                    duration: 1.8,
                    ease: 'power2.out',
                    onUpdate: () => {
                        if (ref.current) {
                            ref.current.textContent = Math.floor(obj.val) + suffix
                        }
                    }
                })
            }
        })

        return () => st.kill()
    }, [target, suffix])

    return <span className="stat-n" ref={ref}>0{suffix}</span>
}

/**
 * About Section + Verified Professional Achievements.
 */
export default function About() {
    const containerRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.section-head-anim', {
                y: 40,
                opacity: 0,
                duration: 1.0,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: '.section-head-anim',
                    start: 'top 90%',
                    once: true,
                }
            })

            gsap.from('.about-left', {
                x: -50,
                opacity: 0,
                duration: 1.1,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: '.about-split',
                    start: 'top 85%',
                    once: true,
                }
            })

            gsap.from('.about-right > p', {
                y: 25,
                opacity: 0,
                duration: 1.0,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.about-split',
                    start: 'top 85%',
                    once: true,
                }
            })

            gsap.from('.achievement-card', {
                y: 20,
                opacity: 0,
                duration: 0.7,
                stagger: 0.08,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.achievements-grid',
                    start: 'top 92%',
                    once: true,
                }
            })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="section-wrap about-section-bg" id="about" ref={containerRef}>
            <div className="section-inner">
                <div className="section-head section-head-anim">
                    <span className="section-num">01</span>
                    <h2 className="section-heading">
                        ABOUT <span>ME</span>
                    </h2>
                </div>

                <div className="about-split">
                    {/* Left – Image */}
                    <div className="about-left">
                        <div className="about-img-box">
                            <div className="about-img-inner">
                                <img
                                    src="/Pratik_Sutar_Photo.png"
                                    alt="Pratik Sutar"
                                    loading="lazy"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' }}
                                />
                            </div>
                            <div className="about-img-caption">
                                <span>DATA &amp; ANALYTICS</span>
                                <span>BASED IN INDIA</span>
                            </div>
                        </div>
                    </div>

                    {/* Right – Narrative */}
                    <div className="about-right">
                        <p>
                            I am a <em>Computer Science graduate (2025)</em> with practical experience in <em>data analytics, data quality, business intelligence</em>, backend development, and AI-powered analytical solutions.
                        </p>
                        <p>
                            Currently, I work as a <em>Catalog Specialist</em> supporting Amazon Operations at <em>Apidel Technologies</em>, where I process <em>200+ cases daily</em> while maintaining a <em>95% quality score</em>. Previously, I worked at <em>Markytics.AI</em>, contributing to data ingestion workflows handling <em>50,000+ daily records</em> and improving <em>SQL query performance by 35%</em>.
                        </p>
                        <p>
                            My technical expertise includes <em>Python, SQL, Power BI, Tableau, Advanced Excel</em>, predictive analytics, data visualization, and AI integration. I am interested in leveraging data and technology to solve real-world business problems and deliver measurable business value.
                        </p>
                    </div>
                </div>

                {/* Verified Professional Achievements */}
                <div className="achievements-section">
                    <div className="achievements-header">
                        <span className="achievements-eyebrow">VERIFIED IMPACT METRICS</span>
                        <h3 className="achievements-title">Professional Achievements</h3>
                    </div>
                    <div className="achievements-grid">
                        {ACHIEVEMENTS.map((item) => (
                            <div key={item.label} className="achievement-card">
                                <Counter target={item.target} suffix={item.suffix} />
                                <span className="achievement-label">{item.label}</span>
                                <span className="achievement-source">{item.source}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
