import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger)

const TABS = ['Data Analytics & BI', 'Data Quality & Ops', 'AI-Powered Analytics', 'Data Engineering']

const INTERESTS_DATA = {
    'Data Analytics & BI': {
        color: '#0096ff',
        featured: {
            title: 'Decision-Ready Business Intelligence',
            sub: 'Power BI · Tableau · Advanced Excel · Python',
            emoji: '📊',
            note: 'Transforming complex multi-domain datasets into interactive KPI dashboards, executive reports, and clear business insights.'
        },
        items: [
            { title: 'Exploratory Data Analysis', sub: 'Pandas, NumPy, Plotly', emoji: '🔍' },
            { title: 'KPI Reporting & Dashboards', sub: 'Power BI, Tableau, Streamlit', emoji: '📈' },
            { title: 'Statistical Analysis', sub: 'Trend, Correlation & Hypothesis Checks', emoji: '📐' },
            { title: 'Data Visualization', sub: 'Interactive Storytelling & Clarity', emoji: '🎨' },
        ],
        skillCard: {
            icon: '📊',
            title: 'Analytics & BI Focus',
            badge: '✦ Core Domain',
            desc: 'Leveraging Python, SQL, Power BI, Tableau, and Advanced Excel to turn raw operational data into measurable business outcomes.',
            tags: ['Power BI', 'Tableau', 'Advanced Excel', 'Pandas', 'Plotly', 'KPI Reporting']
        }
    },
    'Data Quality & Ops': {
        color: '#27AE60',
        featured: {
            title: 'High-Accuracy Data Operations',
            sub: '200+ Daily Cases · 95% Quality Score',
            emoji: '✅',
            note: 'Ensuring catalog integrity, anomaly resolution, and consistent validation across high-volume operational workflows.'
        },
        items: [
            { title: 'Catalog Data Validation', sub: 'Accuracy & Consistency Checks', emoji: '🛡️' },
            { title: 'Operational Analytics', sub: 'Throughput & SLA Tracking', emoji: '⚡' },
            { title: 'AI-Enabled Verification', sub: 'Internal Automation & Audits', emoji: '🤖' },
            { title: 'Data Cleaning & Integrity', sub: 'Standardization & Error Detection', emoji: '🧹' },
        ],
        skillCard: {
            icon: '🛡️',
            title: 'Data Quality Specialist',
            badge: '✦ Production Ops',
            desc: 'Processing 200+ catalog cases daily for Amazon Operations at Apidel Technologies while maintaining a 95% quality score.',
            tags: ['Data Quality', 'Data Validation', 'Data Operations', 'Operational Analytics', 'AI Tools']
        }
    },
    'AI-Powered Analytics': {
        color: '#a855f7',
        featured: {
            title: 'Predictive & Conversational Analytics',
            sub: 'Scikit-learn · Statsmodels · Google Gemini API',
            emoji: '🧠',
            note: 'Combining classical forecasting and clustering with generative AI to accelerate insight discovery and scenario analysis.'
        },
        items: [
            { title: 'Time-Series Forecasting', sub: 'Statsmodels, Predictive Modeling', emoji: '⏱️' },
            { title: 'Anomaly Detection', sub: 'Isolation Forest, Threshold Alerts', emoji: '🚨' },
            { title: 'Customer Segmentation', sub: 'K-Means Clustering & Profiling', emoji: '🎯' },
            { title: 'Conversational BI', sub: 'Google Gemini API Integration', emoji: '✨' },
        ],
        skillCard: {
            icon: '🧠',
            title: 'AI Analytics Developer',
            badge: '✦ Flagship Focus',
            desc: 'Built Insight360 AI across nine industry domains, pairing automated EDA and forecasting with conversational AI insights.',
            tags: ['Scikit-learn', 'Statsmodels', 'Gemini API', 'Forecasting', 'Clustering', 'Anomaly Detection']
        }
    },
    'Data Engineering': {
        color: '#F5A623',
        featured: {
            title: 'Reliable Ingestion & SQL Performance',
            sub: '50K+ Daily Records · 35% Faster SQL',
            emoji: '⚙️',
            note: 'Designing structured MySQL schemas, ETL workflows, and Django/FastAPI data pipelines built for scale and speed.'
        },
        items: [
            { title: 'Data Ingestion APIs', sub: 'Django REST Framework, FastAPI', emoji: '🔌' },
            { title: 'SQL Optimization', sub: 'Query Tuning & Indexing (35% Gain)', emoji: '🚀' },
            { title: 'ETL & Data Modeling', sub: 'MySQL, SQL Server, Structured Flows', emoji: '🗄️' },
            { title: 'API Integration', sub: 'Automated External Data Feeds', emoji: '🔗' },
        ],
        skillCard: {
            icon: '🗄️',
            title: 'Data & Backend Pipelines',
            badge: '✦ Verified Impact',
            desc: 'Engineered data ingestion APIs and MySQL optimizations at Markytics.AI for Smart Collect 2.0 handling 50,000+ daily records.',
            tags: ['MySQL', 'SQL Server', 'ETL Workflows', 'Django', 'FastAPI', 'SQL Optimization']
        }
    }
}

export default function Hobbies() {
    const [activeTab, setActiveTab] = useState(TABS[0])
    const [activeIdx, setActiveIdx] = useState(0)
    const sectionRef = useRef(null)
    const intervalRef = useRef(null)

    const currentData = INTERESTS_DATA[activeTab]
    const items = currentData.items

    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setActiveIdx(i => (i + 1) % items.length)
        }, 5000)
        return () => clearInterval(intervalRef.current)
    }, [activeTab, items.length])

    const switchTab = (tab) => {
        if (tab === activeTab) return
        setActiveTab(tab)
        setActiveIdx(0)
        clearInterval(intervalRef.current)
    }

    const selectItem = (i) => {
        setActiveIdx(i)
        clearInterval(intervalRef.current)
    }

    useEffect(() => {
        if (!sectionRef.current) return
        const ctx = gsap.context(() => {
            gsap.fromTo(
                sectionRef.current.querySelectorAll('.rev-item'),
                { opacity: 0, y: 24 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.08,
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true }
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <div className="section-wrap" id="interests" ref={sectionRef}>
            <div className="section-inner">
                <div className="section-head rev-item">
                    <span className="section-num">07</span>
                    <h2 className="section-heading">
                        CORE <span>DOMAINS</span>
                    </h2>
                    <p className="section-sub">
                        Where Data Analytics, Business Intelligence, Data Quality, and AI-Powered Engineering intersect.
                    </p>
                </div>

                <div className="hobbies-grid">
                    {/* Left: Domain Showcase */}
                    <div className="hb-media-panel rev-item">
                        <div className="hb-tabs">
                            {TABS.map(tab => (
                                <button
                                    key={tab}
                                    type="button"
                                    className={`hb-tab${activeTab === tab ? ' active' : ''}`}
                                    onClick={() => switchTab(tab)}
                                    style={{
                                        position: 'relative',
                                        color: activeTab === tab ? 'var(--text)' : 'var(--muted)',
                                        overflow: 'hidden'
                                    }}
                                >
                                    {activeTab === tab && (
                                        <motion.div
                                            layoutId="active-tab-bg"
                                            style={{
                                                position: 'absolute',
                                                top: 0, left: 0, right: 0, bottom: 0,
                                                background: `linear-gradient(90deg, ${INTERESTS_DATA[tab].color}30, transparent)`,
                                                borderLeft: `3px solid ${INTERESTS_DATA[tab].color}`,
                                                zIndex: -1,
                                                borderRadius: '8px'
                                            }}
                                            transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                                        />
                                    )}
                                    <span style={{ position: 'relative', zIndex: 1 }}>{tab}</span>
                                </button>
                            ))}
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab + "-feature"}
                                initial={{ opacity: 0, x: -16 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 16 }}
                                transition={{ duration: 0.25 }}
                                className="hb-featured"
                                style={{ '--accent': currentData.color }}
                            >
                                <div className="hb-featured-emoji">{currentData.featured.emoji}</div>
                                <div className="hb-featured-text">
                                    <h3 className="hb-featured-title">{currentData.featured.title}</h3>
                                    <p className="hb-featured-sub">{currentData.featured.sub}</p>
                                    <p className="hb-featured-note">{currentData.featured.note}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        <div className="hb-item-list">
                            {items.map((item, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    className={`hb-item${activeIdx === i ? ' active' : ''}`}
                                    onClick={() => selectItem(i)}
                                    style={{ '--accent': currentData.color }}
                                >
                                    <span className="hb-item-icon">{item.emoji}</span>
                                    <div className="hb-item-info">
                                        <span className="hb-item-title">{item.title}</span>
                                        <span className="hb-item-sub">{item.sub}</span>
                                    </div>
                                    {activeIdx === i && (
                                        <div className="hb-progress-bar">
                                            <div className="hb-progress-fill" key={`${activeTab}-${i}`} />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right: Domain Highlight Card */}
                    <div className="hb-skills-panel rev-item" style={{ display: 'flex', flexDirection: 'column' }}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab + "-skill"}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -16 }}
                                transition={{ duration: 0.3 }}
                                className="hb-skill-card"
                                style={{
                                    flex: 1,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    height: '100%',
                                    '--accent': currentData.color,
                                    borderTop: `2px solid ${currentData.color}50`
                                }}
                            >
                                <div className="hb-skill-icon" style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {currentData.skillCard.icon}
                                </div>
                                <div className="hb-skill-content" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <div className="hb-skill-head">
                                        <h3 className="hb-skill-title">{currentData.skillCard.title}</h3>
                                        <div className="hb-certified-badge" style={{ color: currentData.color, borderColor: `${currentData.color}40`, background: `${currentData.color}15` }}>
                                            {currentData.skillCard.badge}
                                        </div>
                                    </div>
                                    <p className="hb-skill-desc" style={{ marginBottom: '2rem' }}>
                                        {currentData.skillCard.desc}
                                    </p>

                                    <div className="hb-instrument-tags" style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                        {currentData.skillCard.tags.map(tag => (
                                            <span key={tag} className="hb-tag" style={{ border: '1px solid var(--border2)', padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.75rem' }}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    )
}
