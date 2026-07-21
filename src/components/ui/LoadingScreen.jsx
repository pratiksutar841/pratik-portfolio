import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen({ onComplete }) {
    const [progress, setProgress] = useState(0)
    
    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(p => {
                if (p >= 100) {
                    clearInterval(timer)
                    setTimeout(() => onComplete(), 500) // Small delay before unmounting
                    return 100
                }
                return p + Math.floor(Math.random() * 15) + 5
            })
        }, 150)
        
        return () => clearInterval(timer)
    }, [onComplete])

    return (
        <motion.div 
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505] text-white overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        >
            {/* Animated initials */}
            <motion.div 
                className="relative z-10 flex items-center justify-center mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <div className="text-6xl font-heading font-black tracking-tighter" style={{
                    background: 'linear-gradient(135deg, #fff 0%, #666 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    PS
                </div>
                {/* Glow behind initials */}
                <div className="absolute inset-0 bg-[#0096ff] blur-[50px] opacity-20" />
            </motion.div>

            {/* Progress line */}
            <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden relative">
                <motion.div 
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#0096ff] to-[#a855f7]"
                    initial={{ width: '0%' }}
                    animate={{ width: `${Math.min(progress, 100)}%` }}
                    transition={{ type: 'spring', stiffness: 50, damping: 20 }}
                />
            </div>
            
            {/* Percentage text */}
            <motion.div 
                className="mt-4 font-mono text-sm tracking-widest text-[var(--muted)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                {Math.min(progress, 100)}%
            </motion.div>
            
            {/* Particle explosion effect on complete */}
            <AnimatePresence>
                {progress >= 100 && (
                    <motion.div
                        className="absolute inset-0 pointer-events-none"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 2 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        style={{
                            background: 'radial-gradient(circle at center, rgba(0,150,255,0.2) 0%, transparent 70%)'
                        }}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    )
}
