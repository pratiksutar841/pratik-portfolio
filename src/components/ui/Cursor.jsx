import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
    const [isHovering, setIsHovering] = useState(false)
    const [isClicking, setIsClicking] = useState(false)
    
    // Core cursor coordinates
    const mouseX = useMotionValue(-100)
    const mouseY = useMotionValue(-100)
    
    // Spring configuration for the outer ring (creates the smooth trailing effect)
    const springConfig = { damping: 25, stiffness: 700, mass: 0.1 }
    const ringX = useSpring(mouseX, springConfig)
    const ringY = useSpring(mouseY, springConfig)

    useEffect(() => {
        const updateMousePosition = (e) => {
            mouseX.set(e.clientX)
            mouseY.set(e.clientY)
        }
        
        const handleMouseDown = () => setIsClicking(true)
        const handleMouseUp = () => setIsClicking(false)
        
        const handleMouseOver = (e) => {
            // Check if hovering over clickable elements
            const target = e.target
            const isClickable = window.getComputedStyle(target).cursor === 'pointer' || 
                                target.tagName.toLowerCase() === 'a' || 
                                target.tagName.toLowerCase() === 'button'
            setIsHovering(isClickable)
        }

        window.addEventListener('mousemove', updateMousePosition)
        window.addEventListener('mousedown', handleMouseDown)
        window.addEventListener('mouseup', handleMouseUp)
        window.addEventListener('mouseover', handleMouseOver)

        return () => {
            window.removeEventListener('mousemove', updateMousePosition)
            window.removeEventListener('mousedown', handleMouseDown)
            window.removeEventListener('mouseup', handleMouseUp)
            window.removeEventListener('mouseover', handleMouseOver)
        }
    }, [mouseX, mouseY])

    // Hide cursor on touch devices completely
    if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
        return null
    }

    return (
        <>
            {/* Inner Dot */}
            <motion.div
                className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[10000]"
                style={{
                    x: mouseX,
                    y: mouseY,
                    translateX: '-50%',
                    translateY: '-50%',
                    backgroundColor: isHovering ? '#a855f7' : '#0096ff', // Changes color on hover
                    boxShadow: isHovering ? '0 0 10px #a855f7' : '0 0 10px #0096ff'
                }}
                animate={{
                    scale: isClicking ? 0.5 : (isHovering ? 0 : 1), // Shrinks on click, disappears on hover
                    opacity: isHovering ? 0 : 1
                }}
                transition={{ duration: 0.15 }}
            />
            
            {/* Outer Ring */}
            <motion.div
                className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]"
                style={{
                    x: ringX,
                    y: ringY,
                    translateX: '-50%',
                    translateY: '-50%',
                    border: '1px solid',
                    borderColor: isHovering ? 'rgba(168, 85, 247, 0.5)' : 'rgba(0, 150, 255, 0.3)',
                    backgroundColor: isHovering ? 'rgba(168, 85, 247, 0.1)' : 'transparent',
                    backdropFilter: isHovering ? 'blur(2px)' : 'none'
                }}
                animate={{
                    width: isHovering ? 60 : 32,
                    height: isHovering ? 60 : 32,
                    scale: isClicking ? 0.8 : 1
                }}
                transition={{ duration: 0.2 }}
            />
        </>
    )
}
