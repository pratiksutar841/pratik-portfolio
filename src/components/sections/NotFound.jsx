import { useNavigate } from 'react-router-dom'

/**
 * Professional 404 Page — Brutal minimalist design.
 */
export default function NotFound() {
    const navigate = useNavigate()

    return (
        <div className="section-wrap" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            <div className="section-inner">
                <div className="error-code" style={{ fontFamily: 'Unbounded', fontSize: 'min(25vw, 15rem)', fontWeight: 900, color: 'var(--red)', lineHeight: 0.8 }}>404</div>
                <h2 className="section-heading" style={{ marginTop: '2rem' }}>PAGE NOT<br /><span>FOUND</span></h2>
                <p style={{ marginTop: '2rem', color: 'var(--muted)', fontFamily: 'Newsreader', fontSize: '1.2rem' }}>
                    The path you are looking for has been moved or deleted.
                </p>
                <button
                    className="btn-brutal btn-red"
                    style={{ marginTop: '3rem', cursor: 'pointer' }}
                    onClick={() => navigate('/')}
                >
                    GO TO HOME
                </button>
            </div>
        </div>
    )
}
