import { useEffect } from 'react'
import { useModalContext } from '../../context/ModalContext'
import { MODAL_DATA } from '../../data/modalData'

/* ── small sub-components ── */

function ArchFlow({ nodes }) {
    return (
        <div className="arch-flow">
            {nodes.map((node, i) => (
                <span key={i} style={{ display: 'contents' }}>
                    <div
                        className={[
                            'arch-node',
                            node.red ? 'red' : '',
                            node.green ? 'green' : '',
                        ]
                            .filter(Boolean)
                            .join(' ')}
                    >
                        {node.label}
                    </div>
                    {i < nodes.length - 1 && (
                        <span className="arch-arrow">→</span>
                    )}
                </span>
            ))}
        </div>
    )
}

function MetricBar({ metrics }) {
    return (
        <div className="modal-metric">
            {metrics.map(m => (
                <div key={m.lbl} className="modal-metric-item">
                    <div className="modal-metric-num">{m.num}</div>
                    <div className="modal-metric-lbl">{m.lbl}</div>
                </div>
            ))}
        </div>
    )
}

/* ── main Modal component ── */

export default function Modal({ id }) {
    const { openModalId, closeModal } = useModalContext()
    const isOpen = openModalId === id
    const data = MODAL_DATA[id]

    useEffect(() => {
        if (!isOpen) return
        const handler = e => { if (e.key === 'Escape') closeModal() }
        document.addEventListener('keydown', handler)
        return () => document.removeEventListener('keydown', handler)
    }, [isOpen, closeModal])

    if (!data) return null

    return (
        <div
            id={id}
            className={`modal-overlay${isOpen ? ' open' : ''}`}
            role="dialog"
            aria-modal="true"
            onClick={e => { if (e.target === e.currentTarget) closeModal() }}
        >
            <div className="modal-box">
                <button type="button" className="modal-close" onClick={closeModal}>✕ Close</button>

                {/* Header */}
                <div className="modal-header">
                    <div className="modal-proj-num">{data.num}</div>
                    <h2 className="modal-title">{data.titleText}</h2>
                    <div className="modal-stack">
                        {data.tags.map(t => (
                            <span key={t} className="modal-tag">{t}</span>
                        ))}
                    </div>
                    {data.links && data.links.length > 0 && (
                        <div className="modal-links-row">
                            {data.links.map(link => (
                                <a
                                    key={link.lbl}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="proj-action-btn primary"
                                >
                                    {link.lbl} ↗
                                </a>
                            ))}
                        </div>
                    )}
                </div>

                {/* Body */}
                <div className="modal-body">
                    <div className="modal-grid">
                        {/* Problem / Overview */}
                        <div>
                            <div className="modal-section-label">Overview &amp; Problem</div>
                            <p className="modal-text">{data.problem}</p>
                        </div>

                        {/* Key Features / Constraints */}
                        <div>
                            <div className="modal-section-label">Key Capabilities</div>
                            <ul className="modal-bullets">
                                {data.constraints.map((c, i) => <li key={i}>{c}</li>)}
                            </ul>
                        </div>

                        {/* Architecture */}
                        <div className="modal-full">
                            <div className="modal-section-label">Architecture</div>
                            <div className="modal-arch">
                                <div className="arch-title">{data.archTitle}</div>
                                <ArchFlow nodes={data.archFlow} />
                            </div>
                        </div>

                        {/* Key Decisions */}
                        <div>
                            <div className="modal-section-label">Technical Decisions</div>
                            <div className="modal-decision-list">
                                {data.decisions.map((d, i) => (
                                    <div key={i} className="decision-item">
                                        <div className="decision-q">{d.q}</div>
                                        <div className="decision-a">{d.a}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quality & Outcomes */}
                        <div>
                            <div className="modal-section-label">Quality &amp; Outcomes</div>
                            <ul className="modal-bullets">
                                {data.quality.map((q, i) => <li key={i}>{q}</li>)}
                                {data.outcomes && data.outcomes.map((o, i) => (
                                    <li key={`out-${i}`}>{o}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Metrics */}
                        <div className="modal-full">
                            <MetricBar metrics={data.metrics} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
