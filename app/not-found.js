import Link from "next/link";
export default function NotFound() { return <main className="site-shell"><header className="site-header"><Link href="/" className="wordmark">FRAME<span>。</span></Link></header><div className="not-found"><p className="eyebrow">404 / NOT FOUND</p><h1>Page not<br/><em>discovered.</em></h1><Link href="/" className="back-link">← Return to archive</Link></div></main>; }
