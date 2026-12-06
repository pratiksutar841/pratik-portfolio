import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import Particles, { ParticlesProvider } from "@tsparticles/react"
import { loadSlim } from "@tsparticles/slim"
import { useThemeContext } from '../../context/ThemeContext'

export default function Background() {
    const { theme } = useThemeContext()
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    const springConfig = { damping: 30, stiffness: 100, mass: 1 }
    const spotlightX = useSpring(mouseX, springConfig)
    const spotlightY = useSpring(mouseY, springConfig)

    const initParticles = async (engine) => {
        await loadSlim(engine)
    }

    useEffect(() => {
        const handleMouseMove = (e) => {
            mouseX.set(e.clientX)
            mouseY.set(e.clientY)
        }
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [mouseX, mouseY])

    return (
        <div className={`fixed inset-0 z-[-1] pointer-events-none overflow-hidden ${theme === 'dark' ? 'bg-[#020202]' : 'bg-[var(--bg)]'}`}>
            
            {/* Layer 2: Noise Texture */}
            <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay" style={{
                backgroundImage: `url('data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)"/%3E%3C/svg%3E')`
            }} />

            {/* Layer 3 & 4: Starfield & Particles (tsParticles v4) */}
            <ParticlesProvider init={initParticles}>
                <Particles
                    id="tsparticles-bg"
                    options={{
                        fullScreen: { enable: false, zIndex: 0 },
                        background: { color: { value: "transparent" } },
                        fpsLimit: 60,
                        particles: {
                            color: { value: ["#ffffff", "#0096ff", "#a855f7"] },
                            number: { density: { enable: true, area: 800 }, value: 80 },
                            opacity: {
                                value: { min: 0.1, max: 0.5 },
                                animation: { enable: true, speed: 1, minimumValue: 0.1, sync: false }
                            },
                            size: {
                                value: { min: 1, max: 3 },
                                animation: { enable: true, speed: 2, minimumValue: 0.1, sync: false }
                            },
                            move: { enable: true, speed: 0.5, direction: "none", random: true, straight: false, outModes: "out" },
                            links: { enable: true, color: "#ffffff", distance: 150, opacity: 0.1, width: 1 }
                        },
                        interactivity: {
                            events: {
                                onHover: { enable: true, mode: "grab" },
                            },
                            modes: { grab: { distance: 140, links: { opacity: 0.5 } } }
                        },
                        detectRetina: true,
                    }}
                    className="absolute inset-0 z-0 opacity-40"
                />
            </ParticlesProvider>

            {/* Layer 5: Blueprint Grid */}
            <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
                backgroundSize: '40px 40px'
            }} />

            {/* Layer 6: Large Radial Light */}
            <motion.div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] rounded-full mix-blend-screen opacity-20"
                style={{
                    background: 'radial-gradient(circle, rgba(0, 150, 255, 0.8) 0%, rgba(168, 85, 247, 0.4) 40%, transparent 70%)',
                    filter: 'blur(100px)'
                }}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.15, 0.25, 0.15]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Layer 7: Glow Circles (Floating) */}
            <motion.div 
                className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] rounded-full opacity-10"
                style={{ background: '#a855f7', filter: 'blur(120px)' }}
                animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
                className="absolute bottom-[10%] right-[10%] w-[50vw] h-[50vw] rounded-full opacity-10"
                style={{ background: '#0096ff', filter: 'blur(150px)' }}
                animate={{ x: [0, -60, 0], y: [0, 40, 0] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />

            {/* Layer 8: Glass Reflections (Subtle gradient overlay) */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent mix-blend-overlay pointer-events-none" />

            {/* Layer 9: Gradient Mesh */}
            <div className={`absolute inset-0 bg-gradient-to-b from-transparent via-transparent ${theme === 'dark' ? 'to-[#050505]' : 'to-[var(--bg)]'} opacity-80`} />

            {/* Layer 10: Mouse Spotlight */}
            <motion.div 
                className="absolute top-0 left-0 w-[40vw] h-[40vw] rounded-full pointer-events-none mix-blend-screen z-10"
                style={{
                    x: spotlightX,
                    y: spotlightY,
                    translateX: '-50%',
                    translateY: '-50%',
                    background: 'radial-gradient(circle, rgba(0, 150, 255, 0.15) 0%, transparent 60%)',
                    filter: 'blur(60px)'
                }}
            />
        </div>
    )
}
