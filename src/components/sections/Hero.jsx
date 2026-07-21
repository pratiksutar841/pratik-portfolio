import { useEffect, useRef, useState, Suspense } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import EarthCanvas from '../3d/Earth'
gsap.registerPlugin(ScrollTrigger)

const ROLES = ["BACKEND ENGINEER", "AI DEVELOPER", "FULL STACK ENGINEER"]

// Magnetic Button Component
function MagneticButton({ children, className, href }) {
    const ref = useRef(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    // Smooth spring physics for the magnetic effect
    const springConfig = { damping: 15, stiffness: 150, mass: 0.1 }
    const springX = useSpring(x, springConfig)
    const springY = useSpring(y, springConfig)

    const handleMouseMove = (e) => {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2

        // Calculate distance from center
        const distanceX = e.clientX - centerX
        const distanceY = e.clientY - centerY

        // Max pull distance
        x.set(distanceX * 0.2)
        y.set(distanceY * 0.2)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.a
            ref={ref}
            href={href}
            className={className}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: springX, y: springY }}
            whileTap={{ scale: 0.95 }}
        >
            {children}
        </motion.a>
    )
}

export default function Hero() {
    const containerRef = useRef(null)
    const mouseRef = useRef({ x: 0, y: 0 })
    const [roleIdx, setRoleIdx] = useState(0)

    // Role text cycler
    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIdx(prev => (prev + 1) % ROLES.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    // Parallax mouse effect
    useEffect(() => {
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e
            const xPos = (clientX / window.innerWidth - 0.5) * 20
            const yPos = (clientY / window.innerHeight - 0.5) * 20

            gsap.to('.hero-parallax-layer', {
                x: xPos,
                y: yPos,
                duration: 1.5,
                ease: 'power2.out',
                stagger: -0.02
            })
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    // Entrance Animation & Scroll Reveal
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Entrance
            const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 2 } })

            tl.fromTo('.hero-solid-text .hero-char',
                { y: 100, opacity: 0, scale: 0.5, filter: 'blur(10px)' },
                { y: 0, opacity: 1, scale: 1, filter: 'blur(0px)', stagger: 0.05 }, 0.2)
                .fromTo('.hero-glass-text .hero-char',
                    { y: 100, opacity: 0, scale: 0.5, filter: 'blur(10px)' },
                    { y: 0, opacity: 1, scale: 1, filter: 'blur(0px)', stagger: 0.05 }, 0.4)
                .fromTo('.hero-role-wrap', { y: 30, opacity: 0 }, { y: 0, opacity: 1 }, 1.0)
                .fromTo('.hero-sub-statement', { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, 1.2)
                .fromTo('.hero-ctas', { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, 1.4)
                .fromTo('.hero-scroll-indicator', { opacity: 0, y: -20 }, { opacity: 1, y: 0 }, 1.8)

            // Scroll Parallax (everything moves up at different speeds)
            gsap.to('.hero-title-group', {
                y: -150,
                opacity: 0,
                scrollTrigger: {
                    trigger: '#hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1
                }
            })

            // Removed hero-3d-wrapper scroll trigger
        }, containerRef)

        return () => ctx.revert()
    }, [])

    const splitText = (text) => text.split('').map((char, i) => (
        <span key={i} className="inline-block hero-char">{char === ' ' ? '\u00A0' : char}</span>
    ))

    return (
        <section className="relative w-full h-screen flex items-center justify-center overflow-hidden" id="hero" ref={containerRef}>

            {/* --- 3D VISUAL OBJECT --- */}
            <div className="absolute inset-0 z-0 flex items-center justify-center translate-x-[15%] translate-y-[-5%] lg:translate-x-[25%] opacity-100">
                <EarthCanvas />
            </div>

            {/* --- HERO CONTENT --- */}
            <div className="relative z-10 flex flex-col items-start text-left px-8 md:px-16 w-full max-w-7xl mx-auto mt-16 hero-parallax-layer">

                {/* Typography Block */}
                <div className="hero-title-group flex flex-col items-start">
                    <h1 className="flex flex-col items-start gap-2 m-0 p-0 pointer-events-none">
                        <span className="hero-solid-text font-heading tracking-tighter uppercase block flex">{splitText("PRATIK")}</span>
                        <span className="hero-glass-text font-heading tracking-tighter uppercase block pointer-events-auto flex">{splitText("SUTAR")}</span>
                    </h1>

                    <div className="hero-role-wrap mt-8 h-[30px] overflow-hidden flex items-start justify-start">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={roleIdx}
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -20, opacity: 0 }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                                className="text-xl md:text-2xl font-mono text-[#0096ff] tracking-[0.2em]"
                            >
                                {ROLES[roleIdx]}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <p className="hero-sub-statement mt-6 max-w-2xl text-[var(--muted)] text-base md:text-lg leading-relaxed font-sans">
                        I build scalable backend platforms, intelligent AI systems, automation workflows, and digital products that <br className="hidden md:block" />
                        <span className="hero-gradient-text font-bold text-xl italic font-serif">transform ideas into impactful software.</span>
                    </p>

                    {/* CTAs */}
                    <div className="hero-ctas mt-10 flex flex-wrap items-start justify-start gap-6">
                        <MagneticButton href="#contact" className="btn-glass-primary">
                            Let's Connect <span className="text-xl leading-none">→</span>
                        </MagneticButton>
                    </div>
                </div>

            </div>

            {/* --- PREMIUM SCROLL INDICATOR --- */}
            <div
                className="hero-scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 cursor-pointer opacity-0 z-20"
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
                <span className="text-[10px] font-mono tracking-widest text-[var(--muted)] uppercase">Scroll</span>
                <div className="mouse-scroll-icon">
                    <div className="mouse-scroll-wheel"></div>
                </div>
            </div>

            {/* Bottom Gradient Fade to blend with next section */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[var(--bg)] to-transparent z-10 pointer-events-none"></div>
        </section>
    )
}
