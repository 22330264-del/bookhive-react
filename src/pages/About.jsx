const team = [
  { name: "Amal Farhat", role: "Lead Developer", initials: "AF" },
  { name: "Leen Shehadi", role: "UI/UX Designer", initials: "LS" },
];

const timeline = [
  { year: "2024", label: "Project Conceived", desc: "BookHive started as a Phase 1 HTML/CSS project." },
  { year: "2025", label: "React Migration", desc: "Rebuilt with ReactJS for a richer user experience." },
  { year: "2026", label: "Launch", desc: "Deployed publicly with full collection and search features." },
];

export default function About() {
  return (
    <>
      <div className="about-hero">
        <div className="hero-bg" />
        <div style={{ position: "relative", zIndex: 1 }}>
          <h1>About BookHive 📚</h1>
          <p>
            We're on a mission to make great literature accessible to everyone — anytime, anywhere, for free.
          </p>
        </div>
      </div>

      <div className="about-content">
        {/* Mission */}
        <h2>Our Mission</h2>
        <p>
          BookHive is an online library platform built by students who believe that access to knowledge
          shouldn't have a paywall. We curate thousands of books across every genre, from timeless classics
          to contemporary bestsellers, and make them freely available to registered members.
        </p>
        <p>
          Our platform was originally created as a web design project and has since grown into a fully
          functional React application with search, filtering, and a growing community of readers.
        </p>

        {/* Values */}
        <h2 style={{ marginTop: "48px" }}>What We Believe</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px", marginBottom: "48px" }}>
          {[
            ["📖", "Open Access", "Every person deserves access to books, regardless of economic status."],
            ["🌍", "Global Reach", "Literature transcends borders — our library has no geographic limits."],
            ["✨", "Curation Matters", "We hand-pick every book to ensure quality and diversity of voice."],
          ].map(([icon, title, desc]) => (
            <div className="feature-card" key={title}>
              <div className="feature-icon">{icon}</div>
              <h3 className="feature-title">{title}</h3>
              <p className="feature-desc">{desc}</p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <h2>Our Journey</h2>
        <div style={{ borderLeft: "2px solid var(--border)", paddingLeft: "24px", marginBottom: "48px" }}>
          {timeline.map((t) => (
            <div key={t.year} style={{ marginBottom: "28px", position: "relative" }}>
              <div style={{
                position: "absolute",
                left: "-33px",
                top: "2px",
                width: "18px",
                height: "18px",
                borderRadius: "50%",
                background: "var(--accent)",
              }} />
              <span style={{ fontSize: "0.78rem", color: "var(--accent)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>{t.year}</span>
              <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 600, margin: "4px 0 4px" }}>{t.label}</h4>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{t.desc}</p>
            </div>
          ))}
        </div>

        {/* Team */}
        <h2>Meet the Team</h2>
        <div className="team-grid">
          {team.map((m) => (
            <div className="team-card" key={m.name}>
              <div className="team-avatar">{m.initials}</div>
              <p className="team-name">{m.name}</p>
              <p className="team-role">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
