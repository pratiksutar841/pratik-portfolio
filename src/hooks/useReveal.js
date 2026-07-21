import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Premium Scroll-Synced Reveal Hook.
 * - Fire exactly at the bottom (top 105%) for that "pop-up" feel.
 * - Fully visible by (top 75%) so the animation is clearly visible as you scroll.
 * - Balanced 1.2s scrub for smooth, weighted motion.
 */
export function useReveal() {
    useEffect(() => {
        // ─── 1. Initialize Lenis (Smooth Scroll) ───
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1.1,
            infinite: false,
        })

        function raf(time) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }
        requestAnimationFrame(raf)

        lenis.on('scroll', ScrollTrigger.update)

        // ─── 2. Global .rev Reveal logic ───
        const revElements = document.querySelectorAll('.rev')

        revElements.forEach((el) => {
            gsap.fromTo(
                el,
                {
                    opacity: 0,
                    y: 50, // More apparent movement
                    scale: 0.96,
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 105%', // Starts just before entering
                        end: 'top 75%',   // Fully solid in the lower third
                        scrub: 1.2,       // Weighted, visible sync
                        markers: false,
                    },
                }
            )
        })

        // ─── Cleanup ───
        return () => {
            lenis.destroy()
            ScrollTrigger.getAll().forEach((t) => t.kill())
        }
    }, [])
}
