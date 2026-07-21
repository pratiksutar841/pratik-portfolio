/**
 * Fixed bottom-left hint showing keyboard shortcuts.
 * Visibility is toggled by useCursor via a JS class — no React state needed.
 */
export default function KeyHint() {
    return (
        <div id="key-hint">
            <span className="key-badge">J</span>/<span className="key-badge">K</span>
            {' '}navigate sections{'\u00a0·\u00a0'}
            <span className="key-badge">ESC</span> close modal
        </div>
    )
}
