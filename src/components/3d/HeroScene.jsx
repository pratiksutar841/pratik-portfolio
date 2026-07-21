import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshTransmissionMaterial, Float, Environment, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Premium 3D Transparent Glass Sphere with Glowing Core
 * Emits soft blue and purple light, rotates based on mouse and time.
 */
function GlassOrb() {
    const orbRef = useRef()
    const coreRef = useRef()

    // Smooth rotation over time
    useFrame((state, delta) => {
        const time = state.clock.getElapsedTime()
        
        // Gentle base rotation
        if (orbRef.current) {
            orbRef.current.rotation.y += delta * 0.1
            orbRef.current.rotation.z = Math.sin(time * 0.2) * 0.1
        }
        
        // Make the core pulse slightly
        if (coreRef.current) {
            const scale = 1 + Math.sin(time * 2) * 0.05
            coreRef.current.scale.set(scale, scale, scale)
            coreRef.current.rotation.y -= delta * 0.5
            coreRef.current.rotation.x += delta * 0.2
        }
    })

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            {/* Outer Glass Sphere */}
            <Sphere ref={orbRef} args={[1.5, 64, 64]}>
                <MeshTransmissionMaterial 
                    backside
                    thickness={0.5}
                    roughness={0}
                    transmission={1}
                    ior={1.5}
                    chromaticAberration={0.06}
                    anisotropy={0.1}
                    distortion={0.1}
                    distortionScale={0.3}
                    temporalDistortion={0.1}
                    clearcoat={1}
                    attenuationDistance={0.5}
                    attenuationColor="#ffffff"
                    color="#f5f5f5"
                />
            </Sphere>

            {/* Glowing Core */}
            <Sphere ref={coreRef} args={[0.7, 32, 32]}>
                <meshStandardMaterial 
                    color="#0096ff" 
                    emissive="#a855f7" 
                    emissiveIntensity={4} 
                    toneMapped={false} 
                />
            </Sphere>

            {/* Glowing Particles inside/around the sphere */}
            <Sparkles count={50} scale={3} size={2} speed={0.4} color="#0096ff" opacity={0.6} />
            <Sparkles count={30} scale={2} size={3} speed={0.2} color="#a855f7" opacity={0.8} />
        </Float>
    )
}

export default function HeroScene() {
    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
            <Canvas 
                camera={{ position: [0, 0, 5], fov: 45 }}
                dpr={Math.min(2, window.devicePixelRatio || 1)} // Cap DPR for performance
                gl={{ antialias: true, alpha: true }}
            >
                <ambientLight intensity={0.2} />
                <directionalLight position={[10, 10, 5]} intensity={1} color="#0096ff" />
                <directionalLight position={[-10, -10, -5]} intensity={1} color="#a855f7" />
                
                {/* Subtle environment reflection for the glass material */}
                <Environment preset="city" />

                <GlassOrb />
            </Canvas>
        </div>
    )
}
