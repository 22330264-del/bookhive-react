import { Link } from "react-router-dom";
import { useState } from "react";
import BookCard, { BookModal } from "../components/BookCard";
import { books } from "../data/books";

const features = [
  { icon: "📚", title: "Vast Collection", desc: "Thousands of titles spanning every genre — from timeless classics to the latest releases." },
  { icon: "🔍", title: "Smart Search", desc: "Find any book instantly with our intelligent search and filter system." },
  { icon: "📖", title: "Read Anywhere", desc: "Access your library on any device, online or offline, whenever inspiration strikes." },
  { icon: "⭐", title: "Curated Lists", desc: "Expert-curated reading lists tailored to your mood, interests, and goals." },
];

export default function Home() {
  const [selected, setSelected] = useState(null);
  const featured = books.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div className="hero-badge">✨ Welcome to BookHive</div>
          <h1>
            Your <em>digital library</em>,<br />reimagined for today
          </h1>
          <p className="hero-sub">
            Discover, borrow, and explore thousands of books from our ever-growing collection — anytime, anywhere.
          </p>
          <div className="hero-cta">
            <Link to="/collection" className="btn-primary">Browse Collection →</Link>
            <Link to="/about" className="btn-outline">Learn More</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="stats-bar">
        {[["12,000+", "Books"], ["4,800+", "Members"], ["200+", "Authors"], ["98%", "Satisfaction"]].map(
          ([num, label]) => (
            <div className="stat-item" key={label}>
              <div className="stat-num">{num}</div>
              <div className="stat-label">{label}</div>
            </div>
          )
        )}
      </div>

      {/* Featured Books */}
      <section className="section">
        <div className="section-header">
          <p className="section-eyebrow">Hand Picked</p>
          <h2 className="section-title">Featured Books</h2>
          <p className="section-subtitle">Discover our editors' picks — stories that will stay with you long after you turn the last page.</p>
        </div>
        <div className="books-grid">
          {featured.map((b) => (
            <BookCard key={b.id} book={b} onClick={setSelected} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <Link to="/collection" className="btn-outline">See All Books →</Link>
        </div>
      </section>

      {/* Features */}
      <section className="section" style={{ background: "rgba(255,255,255,0.02)" }}>
        <div className="section-header">
          <p className="section-eyebrow">Why BookHive</p>
          <h2 className="section-title">Everything you need to read more</h2>
        </div>
        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section" style={{ textAlign: "center" }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(192,132,252,0.12) 0%, rgba(45,212,191,0.08) 100%)",
          border: "1px solid rgba(192,132,252,0.25)",
          borderRadius: "22px",
          padding: "60px 40px",
        }}>
          <h2 className="section-title" style={{ marginBottom: "12px" }}>Ready to start reading?</h2>
          <p className="section-subtitle" style={{ marginBottom: "32px" }}>Join thousands of readers who have already found their next favorite book on BookHive.</p>
          <Link to="/contact" className="btn-primary">Get in Touch</Link>
        </div>
      </section>

      {selected && <BookModal book={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
