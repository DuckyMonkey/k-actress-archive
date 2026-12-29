import Link from "next/link";
import actresses from "../data/actresses";
import ActorGallery from "../components/ActorGallery";

export default function HomePage() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <Link href="/" className="wordmark">FRAME<span>。</span></Link>
        <span className="header-note">KOREAN ACTRESS ARCHIVE</span>
        <a className="header-link" href="#archive">EXPLORE <span>↘</span></a>
      </header>
      <section className="home-intro">
        <p className="eyebrow"><span className="eyebrow-line" /> A COLLECTION OF STORIES & FACES</p>
        <h1>Every role,<br /><em>a different</em> story.</h1>
        <div className="intro-bottom"><p>Lưu giữ những nhân vật đáng nhớ<br />qua từng màn hóa thân.</p><span>EST. 2025<br />SEOUL · EVERYWHERE</span></div>
      </section>
      <section className="archive-section" id="archive">
        <div className="section-heading"><div><p className="eyebrow">THE ARCHIVE / 001</p><h2>Actresses <sup>{String(actresses.length).padStart(2, "0")}</sup></h2></div><p className="section-description">Những gương mặt và vai diễn<br />được lưu lại theo cách của bạn.</p></div>
        <ActorGallery actresses={actresses} />
      </section>
      <footer className="site-footer"><span>FRAME © 2025</span><span>MADE FOR THE LOVE OF STORIES</span><span>BACK TO TOP ↑</span></footer>
    </main>
  );
}
