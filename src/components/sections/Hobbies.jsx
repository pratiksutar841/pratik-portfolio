import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger)

const TABS = ['AI Engineering', 'Building Products', 'Forex Automation', 'Continuous Learning']

const INTERESTS_DATA = {
    'AI Engineering': {
        color: '#0096ff',
        featured: {
            title: 'Intelligent Autonomous Agents',
            sub: 'LLMs · RAG · Vector DBs',
            emoji: '🧠',
            note: 'Building systems that can think, plan, and execute complex workflows without human intervention.'
        },
        items: [
            { title: 'Generative AI', sub: 'OpenAI, Anthropic, Gemini', emoji: '✨' },
            { title: 'Agentic Workflows', sub: 'LangChain, Phidata', emoji: '🤖' },
            { title: 'Data Pipelines', sub: 'ETL, Embeddings, Pinecone', emoji: '📊' },
            { title: 'Model Tuning', sub: 'Prompt Engineering, RAG', emoji: '🎯' },
        ],
        skillCard: {
            icon: '🤖',
            title: 'AI Architect',
            badge: '✦ Advanced',
            desc: 'Designing and deploying intelligent agents that solve real-world problems using state-of-the-art Large Language Models.',
            tags: ['Python', 'LLMs', 'LangChain', 'Phidata', 'RAG', 'Vector DBs']
        }
    },
    'Building Products': {
        color: '#27AE60',
        featured: {
            title: 'Scalable Backend Systems',
            sub: 'FastAPI · Django · PostgreSQL',
            emoji: '🏗️',
            note: 'Crafting robust APIs and microservices designed to handle high concurrency and massive data loads.'
        },
        items: [
            { title: 'API Design', sub: 'RESTful, GraphQL, WebSockets', emoji: '🔌' },
            { title: 'Database Optimization', sub: 'PostgreSQL, Redis, ClickHouse', emoji: '💽' },
            { title: 'System Architecture', sub: 'Microservices, Monoliths', emoji: '📐' },
            { title: 'Security & Auth', sub: 'JWT, OAuth, RBAC', emoji: '🔒' },
        ],
        skillCard: {
            icon: '⚙️',
            title: 'Backend Developer',
            badge: '✦ Expert',
            desc: 'Building the invisible engines that power modern web applications, ensuring they are fast, secure, and highly available.',
            tags: ['FastAPI', 'Django', 'PostgreSQL', 'Redis', 'System Design']
        }
    },
    'Forex Automation': {
        color: '#F5A623',
        featured: {
            title: 'Algorithmic Trading Systems',
            sub: 'Pine Script · TradingView · Webhooks',
            emoji: '📈',
            note: 'Translating complex market strategies into automated, high-precision trading indicators and execution bots.'
        },
        items: [
            { title: 'Custom Indicators', sub: 'Pine Script v5', emoji: '📊' },
            { title: 'Strategy Backtesting', sub: 'Historical Data Analysis', emoji: '⏪' },
            { title: 'Webhook Integration', sub: 'TradingView to FastAPI', emoji: '🔗' },
            { title: 'Market Analytics', sub: 'Price Action, Momentum', emoji: '💹' },
        ],
        skillCard: {
            icon: '📉',
            title: 'Quant Developer',
            badge: '✦ Specialized',
            desc: 'Developing technical indicators and automated signal generators to identify high-probability trading setups in the Forex market.',
            tags: ['TradingView', 'Pine Script', 'Forex', 'Algorithms', 'Webhooks']
        }
    },
    'Continuous Learning': {
        color: '#9B59B6',
        featured: {
            title: 'Emerging Technologies',
            sub: 'Cloud · DevOps · Infrastructure',
            emoji: '🚀',
            note: 'Constantly exploring new paradigms to build better, faster, and more resilient software systems.'
        },
        items: [
            { title: 'Containerization', sub: 'Docker, Kubernetes', emoji: '🐳' },
            { title: 'Cloud Platforms', sub: 'AWS, GCP Deployments', emoji: '☁️' },
            { title: 'CI/CD Pipelines', sub: 'GitHub Actions, Jenkins', emoji: '🔄' },
            { title: 'Monitoring', sub: 'Grafana, Prometheus', emoji: '👀' },
        ],
        skillCard: {
            icon: '📚',
            title: 'Tech Explorer',
            badge: '✦ Always Learning',
            desc: 'A strong believer in the growth mindset. I dedicate time to mastering modern deployment strategies and cloud infrastructure.',
            tags: ['Docker', 'AWS', 'Linux', 'CI/CD', 'Cloud Architecture']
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

    // Auto-slide every 5 seconds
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
        intervalRef.current = setInterval(() => {
            setActiveIdx(prev => (prev + 1) % items.length)
        }, 5000)
    }

    const selectItem = (i) => {
        setActiveIdx(i)
        clearInterval(intervalRef.current)
        intervalRef.current = setInterval(() => {
            setActiveIdx(prev => (prev + 1) % items.length)
        }, 5000)
    }

    // Entrance animation
    useEffect(() => {
        if (!sectionRef.current) return
        gsap.fromTo(
            sectionRef.current.querySelectorAll('.rev-item'),
            { opacity: 0, y: 30 },
            {
                opacity: 1, y: 0,
                duration: 0.9,
                stagger: 0.1,
                scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
            }
        )
    }, [])

    return (
        <div className="section-wrap" id="interests" ref={sectionRef}>
            <div className="section-inner">
                {/* Header */}
                <div className="section-head rev-item">
                    <span className="section-num">06</span>
                    <h2 className="section-heading">
                        MY <span>EXPERTISE</span>
                    </h2>
                    <p className="section-sub">
                        The domains that feed my curiosity and drive my engineering.
                    </p>
                </div>

                <div className="hobbies-grid">
                    {/* ── Left: Media Showcase ── */}
                    <div className="hb-media-panel rev-item">
                        {/* Tabs */}
                        <div className="hb-tabs">
                            {TABS.map(tab => (
                                <button
                                    key={tab}
                                    className={`hb-tab${activeTab === tab ? ' active' : ''}`}
                                    onClick={() => switchTab(tab)}
                                    style={{
                                        position: 'relative',
                                        color: activeTab === tab ? '#fff' : 'var(--muted)',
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

                        {/* Featured Card */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab + "-feature"}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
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

                        {/* Item List */}
                        <div className="hb-item-list">
                            {items.map((item, i) => (
                                <button
                                    key={i}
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

                    {/* ── Right: Skills ── */}
                    <div className="hb-skills-panel rev-item" style={{ display: 'flex', flexDirection: 'column' }}>
                        <AnimatePresence mode="wait">
                            <motion.div 
                                key={activeTab + "-skill"}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.4, delay: 0.1 }}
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
                                    
                                    {/* Tags/Skills list */}
                                    <div className="hb-instrument-tags" style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                        {currentData.skillCard.tags.map(tag => (
                                            <span key={tag} className="hb-tag" style={{ border: '1px solid rgba(255,255,255,0.1)', padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.75rem' }}>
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
