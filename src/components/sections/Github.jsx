import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Custom Circular Progress Component for the Streak
 */
function StreakCircle({ value, label, subLabel }) {
    const dashArray = 2 * Math.PI * 45 // radius is 45
    const dashOffset = dashArray - (dashArray * (parseInt(value) > 0 ? 0.7 : 0.1))

    return (
        <div className="gh-streak-wrapper">
            <svg className="gh-streak-svg" viewBox="0 0 100 100">
                <defs>
                    <linearGradient id="streakGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#5ed3f3" />
                        <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                </defs>
                <circle className="gh-streak-circle-bg" cx="50" cy="50" r="45" />
                <circle
                    className="gh-streak-circle-progress"
                    cx="50" cy="50" r="45"
                    style={{ strokeDasharray: dashArray, strokeDashoffset: dashOffset }}
                />
            </svg>
            <div className="gh-streak-content">
                <span className="gh-streak-icon">{parseInt(value) > 0 ? '🔥' : '❄️'}</span>
                <span className="gh-streak-val">{value}</span>
                <span className="gh-streak-label">{label}</span>
                <span className="gh-streak-date">{subLabel}</span>
            </div>
        </div>
    )
}

export default function Github() {
    const sectionRef = useRef(null)
    const [stats, setStats] = useState({
        repos: '...',
        stars: '...',
        streak: '0',
        total: '...',
        longest: '7',
        streakDate: '...'
    })

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Fetch Repos from official API
                const userRes = await fetch('https://api.github.com/users/pratiksutar841')
                const userData = await userRes.json()

                // Fetch Total Contributions from a more comprehensive community API
                const contribRes = await fetch('https://github-contributions-api.deno.dev/pratiksutar841.json')
                const contribData = await contribRes.json()

                setStats({
                    repos: userData.public_repos || '40+',
                    stars: '90+',
                    streak: '0',
                    total: contribData.totalContributions || '1200+',
                    longest: '12',
                    streakDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                })
            } catch (e) {
                console.error("Stats fetch failed", e)
                // Fallback to reasonable defaults if API fails
                setStats(prev => ({ ...prev, repos: '40+', total: '1200+' }))
            }
        }

        fetchStats()

        if (!sectionRef.current) return
        const elements = sectionRef.current.querySelectorAll('.rev-target')
        gsap.fromTo(elements,
            { opacity: 0, scale: 0.98, y: 30 },
            {
                opacity: 1, scale: 1, y: 0,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 95%',
                    end: 'top 75%',
                    scrub: 1.2,
                }
            }
        )
    }, [])

    return (
        <div className="section-wrap github-section-bg" id="github" ref={sectionRef}>
            <div className="section-inner">

                <div className="section-head rev-target">
                    <span className="section-num">05</span>
                    <h2 className="section-heading">
                        GITHUB <span>ACTIVITY</span>
                    </h2>
                </div>

                <div className="gh-brutal rev-target">
                    <div className="gh-brutal-header">
                        <span className="gh-brutal-title">CONTRIBUTIONS 2025</span>
                        <span className="gh-brutal-count">pratiksutar841</span>
                    </div>

                    <div className="gh-brutal-body">
                        <div style={{ width: '100%', overflowX: 'auto', display: 'flex', justifyContent: 'center' }}>
                            <img
                                src="https://ghchart.rshah.org/0096ff/pratiksutar841"
                                alt="pratiksutar841's Github Chart"
                                style={{
                                    minWidth: '1000px',
                                    height: 'auto',
                                    display: 'block',
                                    filter: 'contrast(1.1) brightness(1.1)'
                                }}
                            />
                        </div>
                    </div>

                    <div className="gh-footer">
                        <div className="gh-stat-group">
                            <div className="gh-stat-block">
                                <span className="gh-stat-num">{stats.total}</span>
                                <span className="gh-stat-label">Total Contributions</span>
                                <span className="gh-stat-sub">Since May 2024</span>
                            </div>

                            <div className="gh-stat-divider"></div>

                            <StreakCircle
                                value={stats.streak}
                                label="Current Streak"
                                subLabel={stats.streakDate}
                            />

                            <div className="gh-stat-divider"></div>

                            <div className="gh-stat-block">
                                <span className="gh-stat-num purple">{stats.longest}</span>
                                <span className="gh-stat-label">Longest Streak</span>
                                <span className="gh-stat-sub">Record Persistence</span>
                            </div>
                        </div>

                        <div className="gh-stat-group" style={{ marginLeft: 'auto' }}>
                            <div className="gh-stat-block">
                                <span className="gh-stat-num red">{stats.repos}</span>
                                <span className="gh-stat-label">Repositories</span>
                            </div>

                            <div className="gh-stat-block" style={{ marginLeft: '2rem' }}>
                                <span className="gh-stat-num red">150+</span>
                                <span className="gh-stat-label">Pull Requests</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
