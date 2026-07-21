import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * LeetCode Section - Refined to match the reference gauge design.
 * - Displays a segmented progress ring.
 * - Removed recent submissions.
 * - Side cards for category breakdowns.
 */
export default function Leetcode() {
    const sectionRef = useRef(null)
    const [leetData, setLeetData] = useState({
        totalSolved: 0,
        totalQuestions: 3860,
        easySolved: 0,
        totalEasy: 929,
        mediumSolved: 0,
        totalMedium: 2019,
        hardSolved: 0,
        totalHard: 912,
        acceptanceRate: 0,
        ranking: 0,
        contributionPoints: 0,
        reputation: 0
    })

    useEffect(() => {
        const fetchLeetData = async () => {
            try {
                const res = await fetch('https://leetcode-api-faisalshohag.vercel.app/pratiksutar841')
                const data = await res.json()

                if (data && data.totalSolved !== undefined) {
                    const allStats = data.totalSubmissions ? data.totalSubmissions.find(s => s.difficulty === 'All') : null;
                    const accRate = allStats ? ((allStats.count / allStats.submissions) * 100).toFixed(1) : 0;

                    setLeetData({
                        totalSolved: data.totalSolved,
                        totalQuestions: data.totalQuestions,
                        easySolved: data.easySolved,
                        totalEasy: data.totalEasy,
                        mediumSolved: data.mediumSolved,
                        totalMedium: data.totalMedium,
                        hardSolved: data.hardSolved,
                        totalHard: data.totalHard,
                        acceptanceRate: accRate,
                        ranking: data.ranking,
                        contributionPoints: data.contributionPoint || 0,
                        reputation: data.reputation || 0
                    })
                }
            } catch (e) {
                console.error("LeetCode fetch error", e)
            }
        }

        fetchLeetData()

        if (!sectionRef.current) return
        const elements = sectionRef.current.querySelectorAll('.rev-target')
        gsap.fromTo(elements,
            { opacity: 0, y: 30 },
            {
                opacity: 1, y: 0,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 90%',
                }
            }
        )
    }, [])

    const radius = 45;
    const circumference = 2 * Math.PI * radius;

    // Calculate offsets for segments
    // We want the Easy (Green) to start, then Medium (Yellow), then Hard (Red)
    const easyRatio = leetData.totalSolved > 0 ? leetData.easySolved / leetData.totalSolved : 0;
    const mediumRatio = leetData.totalSolved > 0 ? leetData.mediumSolved / leetData.totalSolved : 0;
    const hardRatio = leetData.totalSolved > 0 ? leetData.hardSolved / leetData.totalSolved : 0;

    const easyLen = easyRatio * circumference;
    const mediumLen = mediumRatio * circumference;
    const hardLen = hardRatio * circumference;

    return (
        <div className="section-wrap" id="leetcode" ref={sectionRef}>
            <div className="section-inner" style={{ background: 'transparent' }}>

                <div className="section-head rev-target">
                    <span className="section-num">06</span>
                    <h2 className="section-heading">
                        LEETCODE <span>STATUS</span>
                    </h2>
                </div>

                <div className="gh-brutal rev-target" style={{ marginTop: '2rem' }}>
                    <div className="gh-brutal-header" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <span className="gh-brutal-title">LEETCODE STATS</span>
                        <span className="gh-brutal-count">pratiksutar841 | #{leetData.ranking}</span>
                    </div>

                    <div className="leet-inhouse-container">
                        <div className="leet-top-row">
                            {/* The Gauge */}
                            <div className="leet-gauge-container">
                                <svg className="leet-gauge-svg" viewBox="0 0 100 100">
                                    <circle className="leet-gauge-bg" cx="50" cy="50" r={radius} />

                                    {/* Easy Segment */}
                                    <circle
                                        className="leet-gauge-segment easy"
                                        cx="50" cy="50" r={radius}
                                        strokeDasharray={`${easyLen} ${circumference}`}
                                        strokeDashoffset={0}
                                    />
                                    {/* Medium Segment */}
                                    <circle
                                        className="leet-gauge-segment medium"
                                        cx="50" cy="50" r={radius}
                                        strokeDasharray={`${mediumLen} ${circumference}`}
                                        strokeDashoffset={-easyLen}
                                    />
                                    {/* Hard Segment */}
                                    <circle
                                        className="leet-gauge-segment hard"
                                        cx="50" cy="50" r={radius}
                                        strokeDasharray={`${hardLen} ${circumference}`}
                                        strokeDashoffset={-(easyLen + mediumLen)}
                                    />
                                </svg>

                                <div className="leet-gauge-content">
                                    <div className="leet-gauge-main">
                                        {leetData.totalSolved}
                                        <span className="leet-gauge-total">/{leetData.totalQuestions}</span>
                                    </div>
                                    <div className="leet-gauge-label">
                                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>
                                        Solved
                                    </div>
                                    <div className="leet-gauge-sub">0 Attempting</div>
                                </div>
                            </div>

                            {/* Difficulty Category Blocks */}
                            <div className="leet-side-stats">
                                <div className="leet-side-card">
                                    <span className="leet-side-label easy">Easy</span>
                                    <span className="leet-side-val">{leetData.easySolved} <span>/{leetData.totalEasy}</span></span>
                                </div>
                                <div className="leet-side-card">
                                    <span className="leet-side-label medium">Med.</span>
                                    <span className="leet-side-val">{leetData.mediumSolved} <span>/{leetData.totalMedium}</span></span>
                                </div>
                                <div className="leet-side-card">
                                    <span className="leet-side-label hard">Hard</span>
                                    <span className="leet-side-val">{leetData.hardSolved} <span>/{leetData.totalHard}</span></span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="gh-footer">
                        <div className="gh-stat-block">
                            <span className="gh-stat-num">{leetData.acceptanceRate}%</span>
                            <span className="gh-stat-label">Acceptance Rate</span>
                        </div>
                        <div className="gh-stat-divider"></div>
                        <div className="gh-stat-block" style={{ gridColumn: 'span 1' }}>
                            <span className="gh-stat-num purple">{leetData.contributionPoints}</span>
                            <span className="gh-stat-label">Points</span>
                        </div>
                        <div className="gh-stat-divider"></div>
                        <div className="gh-stat-block">
                            <span className="gh-stat-num red">{leetData.reputation}</span>
                            <span className="gh-stat-label">Reputation</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}
