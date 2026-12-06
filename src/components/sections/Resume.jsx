import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const RESUME_PATH = '/Pratik_Sutar_Data_Analytics_UAE.pdf'

/**
 * Resume section — Linked to /Pratik_Sutar_Resume.pdf in public/.
 */
export default function Resume() {
    const sectionRef = useRef(null)
    const [hasPdf, setHasPdf] = useState(null)
    const [notice, setNotice] = useState('')

    useEffect(() => {
        // Verify whether the PDF exists and is an actual PDF (not SPA HTML fallback)
        fetch(RESUME_PATH, { method: 'HEAD' })
            .then(res => {
                const ct = res.headers.get('content-type') || ''
                setHasPdf(res.ok && ct.includes('pdf'))
            })
            .catch(() => setHasPdf(false))
    }, [])

    useEffect(() => {
        if (!sectionRef.current) return

        const ctx = gsap.context(() => {
            const elements = sectionRef.current.querySelectorAll('.rev-target')
            gsap.fromTo(elements,
                { opacity: 0, y: 40, scale: 0.97 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 90%',
                        once: true,
                    }
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    const handleDownloadClick = (e) => {
        if (hasPdf === false) {
            e.preventDefault()
            setNotice('Resume PDF not found yet. Place your latest file at public/Pratik_Sutar_Data_Analytics_UAE.pdf to enable instant download.')
        }
    }

    return (
        <div className="section-wrap resume-section-bg" id="resume" ref={sectionRef}>
            <div className="section-inner">
                <div className="section-head rev-target">
                    <span className="section-num">08</span>
                    <h2 className="section-heading">
                        GET MY <span>RESUME</span>
                    </h2>
                </div>

                <div className="resume-brutal rev-target">
                    <div className="resume-b-left">
                        <div className="resume-b-title">Curriculum Vitae</div>
                        <p className="resume-b-desc">
                            Computer Science graduate (2025) with experience across Data Analytics, Business Intelligence, Data Quality, Operational Analytics, and Backend Engineering.
                        </p>
                        <div className="resume-meta">
                            <div className="resume-meta-item">
                                Focus<span>Data &amp; BI</span>
                            </div>
                            <div className="resume-meta-item">
                                Format<span>PDF</span>
                            </div>
                            <div className="resume-meta-item">
                                Target Market<span>UAE &amp; Global</span>
                            </div>
                        </div>
                        {notice && (
                            <p className="resume-notice" role="status">
                                {notice}
                            </p>
                        )}
                    </div>

                    <div className="resume-b-right">
                        <a
                            href={RESUME_PATH}
                            download="Pratik_Sutar_Data_Analytics_UAE.pdf"
                            onClick={handleDownloadClick}
                            className="dl-brutal"
                        >
                            ↓ DOWNLOAD RESUME
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}
