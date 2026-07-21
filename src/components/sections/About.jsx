import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Counter — counts up exactly once per session.
 * sessionStorage remembers if the animation already fired.
 */
function Counter({ target }) {
    const ref = useRef(null)
    const key = `counted_${target}`

    useEffect(() => {
        if (!ref.current) return

        const obj = { val: 0 }
        ScrollTrigger.create({
            trigger: ref.current,
            start: 'top 95%',
            once: true,  // fires only once per page load
            onEnter: () => {
                gsap.to(obj, {
                    val: target,
                    duration: 2,
                    ease: 'power2.out',
                    onUpdate: () => {
                        if (ref.current) {
                            ref.current.textContent = Math.floor(obj.val) + '+'
                        }
                    }
                })
            }
        })
    }, [target])

    return <span className="stat-n" ref={ref}>0</span>
}

/**
 * About Section.
 */
export default function About() {
    const containerRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Reveal Heading
            gsap.from('.section-head-anim', {
                y: 40,
                opacity: 0,
                duration: 1.2,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: '.section-head-anim',
                    start: 'top 90%',
                    once: true,
                }
            })

            // Reveal Split Content
            gsap.from('.about-left', {
                x: -60,
                opacity: 0,
                duration: 1.4,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: '.about-split',
                    start: 'top 85%',
                    once: true,
                }
            })

            gsap.from('.about-right > p', {
                y: 30,
                opacity: 0,
                duration: 1.2,
                stagger: 0.12,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.about-split',
                    start: 'top 85%',
                    once: true,
                }
            })

            gsap.from('.stat-item-naked', {
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.stats-naked',
                    start: 'top 95%',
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
                        A LITTLE <span>ABOUT ME</span>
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
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' }}
                                />
                            </div>
                            <div className="about-img-caption">
                                <span>SOFTWARE ENGINEER</span>
                                <span>BASED IN INDIA</span>
                            </div>
                        </div>
                    </div>

                    {/* Right – Narrative */}
                    <div className="about-right">
                        <p>
                            I'm a <em>Software Engineer</em> specializing in <em>Backend Development</em> and <em>AI Engineering</em>. I build scalable APIs, intelligent automation systems, and AI-powered applications that solve real-world problems.
                        </p>
                        <p>
                            My expertise spans <em>Python, Django, FastAPI, PostgreSQL, REST APIs, Docker, and Large Language Models (LLMs)</em>. From backend architecture to AI agent workflows and intelligent data pipelines, I enjoy building software that is fast, reliable, and easy to scale.
                        </p>
                        <p>
                            I'm passionate about <em>clean architecture</em>, efficient system design, and leveraging AI to create smarter products that deliver <em>exceptional user experiences</em>.
                        </p>

                        <div className="stats-naked">
                            <div className="stat-item-naked">
                                <Counter target={1} />
                                <span className="stat-label-naked">Years of Exp</span>
                            </div>
                            <div className="stat-item-naked">
                                <Counter target={40} />
                                <span className="stat-label-naked">Projects Done</span>
                            </div>
                            <div className="stat-item-naked">
                                <Counter target={1200} />
                                <span className="stat-label-naked">Github Commits</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
