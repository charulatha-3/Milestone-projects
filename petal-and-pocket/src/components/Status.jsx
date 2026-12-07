export function LoadingState() {
  return <div className="status-state"><div className="spinner" /><h3>Gathering lovely things…</h3><p>Just a moment while we fill the shelves.</p></div>;
}

export function ErrorState({ message, onRetry }) {
  return <div className="status-state"><div className="status-icon">☁</div><h3>Our shelves are taking a little nap</h3><p>{message}</p>{onRetry && <button className="primary-button" onClick={onRetry}>Try again</button>}</div>;
}