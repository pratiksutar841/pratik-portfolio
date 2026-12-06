import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CERTIFICATIONS = [
    {
        title: 'Oracle Cloud Infrastructure 2025 Certified Data Science Professional',
        issuer: 'Oracle',
        focus: 'Cloud Data Science · ML Lifecycle · OCI',
    },
    {
        title: 'Career Essentials in Data Analysis',
        issuer: 'Microsoft & LinkedIn',
        focus: 'Data Analysis · Business Intelligence · Analytics Foundations',
    },
    {
        title: 'Deloitte Data Analytics Job Simulation',
        issuer: 'Forage',
        focus: 'Data Modeling · Business Insights · Dashboard Reporting',
    },
]

const EDUCATION = {
    degree: 'Bachelor of Engineering – Computer Science',
    university: 'Visvesvaraya Technological University (VTU)',
    graduationYear: '2025',
    aggregate: '86%',
}

/**
 * Education & Certifications Section.
 */
export default function Credentials() {
    const sectionRef = useRef(null)

    useEffect(() => {
        if (!sectionRef.current) return
        const ctx = gsap.context(() => {
            gsap.from('.cred-card', {
                y: 28,
                opacity: 0,
                duration: 0.7,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.cred-grid',
                    start: 'top 88%',
                    once: true,
                }
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="section-wrap" id="credentials" ref={sectionRef}>
            <div className="section-inner">
                <div className="section-head">
                    <span className="section-num">05</span>
                    <h2 className="section-heading">
                        EDUCATION &amp; <span>CERTIFICATIONS</span>
                    </h2>
                </div>

                <div className="cred-grid">
                    {/* Education Card */}
                    <div className="cred-card cred-edu-card">
                        <span className="cred-eyebrow">ACADEMIC BACKGROUND</span>
                        <h3 className="cred-edu-degree">{EDUCATION.degree}</h3>
                        <p className="cred-edu-uni">{EDUCATION.university}</p>

                        <div className="cred-edu-stats">
                            <div className="cred-edu-stat">
                                <span className="cred-stat-label">Graduation Year</span>
                                <span className="cred-stat-val">{EDUCATION.graduationYear}</span>
                            </div>
                            <div className="cred-edu-stat">
                                <span className="cred-stat-label">Aggregate Score</span>
                                <span className="cred-stat-val highlight">{EDUCATION.aggregate}</span>
                            </div>
                        </div>
                    </div>

                    {/* Certifications Card */}
                    <div className="cred-card cred-certs-card">
                        <span className="cred-eyebrow">VERIFIED CERTIFICATIONS</span>
                        <div className="cred-cert-list">
                            {CERTIFICATIONS.map((cert) => (
                                <div key={cert.title} className="cred-cert-item">
                                    <div className="cred-cert-top">
                                        <h4 className="cred-cert-title">{cert.title}</h4>
                                        <span className="cred-cert-issuer">{cert.issuer}</span>
                                    </div>
                                    <p className="cred-cert-focus">{cert.focus}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
