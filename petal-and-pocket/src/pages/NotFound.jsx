import { Link } from "react-router-dom";

export default function NotFound() {
  return <main className="not-found"><span className="eyebrow">OOPS, A LITTLE DETOUR</span><div className="not-found-number">404</div><h1>This page wandered off.</h1><p>Let's take you back to the lovely things.</p><Link to="/" className="primary-button">Back to the shop ↗</Link></main>;
}