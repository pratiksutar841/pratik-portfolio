import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Animated Number for live increment effect.
 */
function AnimatedNumber({ value }) {
    const ref = useRef(null)

    useEffect(() => {
        if (value === '...' || isNaN(parseInt(value))) {
            if (ref.current) ref.current.textContent = value
            return
        }

        const target = parseInt(value)
        const ctx = gsap.context(() => {
            const obj = { val: 0 }
            ScrollTrigger.create({
                trigger: ref.current,
                start: 'top 95%',
                once: true,
                onEnter: () => {
                    gsap.to(obj, {
                        val: target,
                        duration: 2,
                        ease: 'power2.out',
                        onUpdate: () => {
                            if (ref.current) ref.current.textContent = Math.floor(obj.val)
                        }
                    })
                }
            })
        }, ref)
        
        return () => ctx.revert()
    }, [value])

    return <span ref={ref}>{value === '...' ? '...' : 0}</span>
}

/**
 * Combined Platform Activity Hub
 * - Side-by-side equal height cards for GitHub and LeetCode
 * - Hover animations and profile links
 */
export default function Activity() {
    const sectionRef = useRef(null)
    const [ghStats, setGhStats] = useState({ repos: '...', total: '...' })
    const [leetStats, setLeetStats] = useState({ total: 0, easy: 0, med: 0, hard: 0, rank: '...', all: 3860 })

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Fetch GitHub
                const ghRes = await fetch('https://api.github.com/users/pratiksutar841')
                const ghData = await ghRes.json()
                const ghContribRes = await fetch('https://github-contributions-api.deno.dev/pratiksutar841.json')
                const ghContribData = await ghContribRes.json()
                setGhStats({
                    repos: ghData.public_repos ?? '—',
                    total: ghContribData.totalContributions ?? '—'
                })

                // Fetch LeetCode
                const leetRes = await fetch('https://leetcode-api-faisalshohag.vercel.app/pratiksutar841')
                const leetData = await leetRes.json()
                if (leetData && leetData.totalSolved !== undefined) {
                    setLeetStats({
                        total: leetData.totalSolved,
                        easy: leetData.easySolved,
                        med: leetData.mediumSolved,
                        hard: leetData.hardSolved,
                        rank: leetData.ranking,
                        all: leetData.totalQuestions
                    })
                }
            } catch (e) {
                console.error("Stats hub fetch failed", e)
            }
        }
        fetchStats()

        // Reveal animation
        if (!sectionRef.current) return
        gsap.fromTo(sectionRef.current.querySelectorAll('.rev-target'),
            { opacity: 0, y: 30 },
            {
                opacity: 1, y: 0,
                duration: 1,
                stagger: 0.15,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 85%',
                }
            }
        )
    }, [])

    return (
        <div className="section-wrap" id="activity" ref={sectionRef}>
            <div className="section-inner">

                <div className="section-head rev-target">
                    <span className="section-num">06</span>
                    <h2 className="section-heading">
                        PLATFORM <span>HUB</span>
                    </h2>
                </div>

                <div className="activity-grid">
                    {/* GitHub Card */}
                    <div
                        className="activity-card github rev-target"
                        onClick={() => window.open('https://github.com/pratiksutar841', '_blank')}
                    >
                        <div className="act-card-inner">
                            <div className="act-card-header">
                                <div className="act-platform">
                                    <div className="act-icon-wrap">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="act-title">GitHub</h4>
                                        <p className="act-user">@pratiksutar841</p>
                                    </div>
                                </div>
                                <div className="act-badge">PRO</div>
                            </div>

                            <div className="act-body">
                                <div className="act-gh-chart">
                                    <img
                                        src="https://ghchart.rshah.org/0096ff/pratiksutar841"
                                        alt="GitHub Map"
                                    />
                                </div>
                                <div className="act-stats">
                                    <div className="act-stat-item">
                                        <span className="act-num"><AnimatedNumber value={ghStats.total} /></span>
                                        <span className="act-lbl">Contributions</span>
                                    </div>
                                    <div className="act-stat-item">
                                        <span className="act-num"><AnimatedNumber value={ghStats.repos} /></span>
                                        <span className="act-lbl">Repos</span>
                                    </div>
                                </div>
                            </div>

                            <div className="act-card-footer">
                                <span>VIEW PROFILE</span>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                            </div>
                        </div>
                    </div>

                    {/* LeetCode Card */}
                    <div
                        className="activity-card leetcode rev-target"
                        onClick={() => window.open('https://leetcode.com/u/pratiksutar841/', '_blank')}
                    >
                        <div className="act-card-inner">
                            <div className="act-card-header">
                                <div className="act-platform">
                                    <div className="act-icon-wrap leet">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-9.88 9.88a1.374 1.374 0 0 0 0 1.94l6.09 6.09a1.374 1.374 0 0 0 1.94 0l9.88-9.88a1.374 1.374 0 0 0 0-1.94L14.463.414A1.374 1.374 0 0 0 13.483 0zm-5.103 5.636l1.244 1.244a.275.275 0 0 1 0 .388l-2.733 2.733c-.104.104-.104.28 0 .388l2.733 2.733a.275.275 0 0 1 0 .388l-1.244 1.244a.275.275 0 0 1-.388 0l-4.177-4.177a.275.275 0 0 1 0-.388l4.177-4.177a.275.275 0 0 1 .388 0zm6.183 2.144c.433 0 .783.35.783.783v2.733c0 .104.084.188.188.188h2.733c.433 0 .783.35.783.783v1.244a.783.783 0 0 1-.783.783h-2.733a.188.188 0 0 0-.188.188v2.733a.783.783 0 0 1-.783.783h-1.244a.783.783 0 0 1-.783-.783v-2.733a.188.188 0 0 0-.188-.188h-2.733a.783.783 0 0 1-.783-.783v-1.244c0-.433.35-.783.783-.783h2.733a.188.188 0 0 0 .188-.188V8.563c0-.433.35-.783.783-.783h1.244z" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="act-title">LeetCode</h4>
                                        <p className="act-user">@pratiksutar841</p>
                                    </div>
                                </div>
                                <div className="act-badge leet">#{leetStats.rank}</div>
                            </div>

                            <div className="act-body leet">
                                <div className="act-leet-gauge">
                                    <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
                                        <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                                        {(() => {
                                            const r = 42;
                                            const circumference = 2 * Math.PI * r;
                                            const easyLen = (leetStats.easy / (leetStats.total || 1)) * circumference;
                                            const medLen = (leetStats.med / (leetStats.total || 1)) * circumference;
                                            const hardLen = (leetStats.hard / (leetStats.total || 1)) * circumference;

                                            return (
                                                <>
                                                    <circle cx="50" cy="50" r={r} fill="none" stroke="#26bdad" strokeWidth="6" strokeDasharray={`${easyLen} ${circumference}`} strokeDashoffset={0} strokeLinecap="round" />
                                                    <circle cx="50" cy="50" r={r} fill="none" stroke="#feb621" strokeWidth="6" strokeDasharray={`${medLen} ${circumference}`} strokeDashoffset={-easyLen} strokeLinecap="round" />
                                                    <circle cx="50" cy="50" r={r} fill="none" stroke="#fe365e" strokeWidth="6" strokeDasharray={`${hardLen} ${circumference}`} strokeDashoffset={-(easyLen + medLen)} strokeLinecap="round" />
                                                </>
                                            )
                                        })()}
                                    </svg>
                                    <div className="act-gauge-txt">
                                        <span className="big"><AnimatedNumber value={leetStats.total} /></span>
                                        <span className="small">Solved</span>
                                    </div>
                                </div>

                                <div className="act-leet-breakdown">
                                    <div className="act-b-row">
                                        <div className="b-lbl-group">
                                            <div className="b-dot easy"></div>
                                            <span className="b-lbl">Easy</span>
                                        </div>
                                        <span className="b-val"><AnimatedNumber value={leetStats.easy} /> <span>/{leetStats.all ? Math.round(leetStats.all * 0.25) : 929}</span></span>
                                    </div>
                                    <div className="act-b-row">
                                        <div className="b-lbl-group">
                                            <div className="b-dot medium"></div>
                                            <span className="b-lbl">Med.</span>
                                        </div>
                                        <span className="b-val"><AnimatedNumber value={leetStats.med} /> <span>/{leetStats.all ? Math.round(leetStats.all * 0.5) : 2019}</span></span>
                                    </div>
                                    <div className="act-b-row">
                                        <div className="b-lbl-group">
                                            <div className="b-dot hard"></div>
                                            <span className="b-lbl">Hard</span>
                                        </div>
                                        <span className="b-val"><AnimatedNumber value={leetStats.hard} /> <span>/{leetStats.all ? Math.round(leetStats.all * 0.25) : 912}</span></span>
                                    </div>
                                </div>
                            </div>

                            <div className="act-card-footer">
                                <span>VIEW PROFILE</span>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}
