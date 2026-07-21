import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Premium scroll progress using GSAP ScrollTrigger for 
 * sub-pixel precision and smoother performance.
 */
export default function ScrollProgress() {
    const barRef = useRef(null)

    useEffect(() => {
        if (!barRef.current) return

        const anim = gsap.to(barRef.current, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
                trigger: document.documentElement,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.3,
            }
        })

        return () => {
            anim.kill()
            ScrollTrigger.getAll().forEach(t => t.kill())
        }
    }, [])

    return (
        <div id="scroll-progress">
            <div id="scroll-progress-bar" ref={barRef} style={{ transformOrigin: 'left', scaleX: 0 }} />
        </div>
    )
}
