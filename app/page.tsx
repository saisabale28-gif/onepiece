import Link from 'next/link';

export default function HomePage() {
  const features = [
    { icon: '🎬', title: 'All Episodes', desc: 'Every episode from East Blue to Egghead, fully catalogued and ready to stream.' },
    { icon: '📍', title: 'Watch History', desc: 'Your progress is saved automatically. Pick up exactly where you left off.' },
    { icon: '🔍', title: 'Smart Search', desc: 'Search by episode name, arc, or number to find any episode instantly.' },
    { icon: '🔒', title: 'Secure Account', desc: 'Sign in with Google or email. Your watchlist stays private and synced.' },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-badge">
              <span>⚓</span> The Pirate King Awaits
            </div>
            <h1 className="hero-title">
              Set Sail With
              <span className="hero-title-gold">One Piece</span>
            </h1>
            <p className="hero-desc">
              Stream every episode of the greatest pirate adventure ever told.
              Follow Monkey D. Luffy and his crew across the Grand Line.
            </p>
            <div className="hero-actions">
              <Link href="/episodes" className="btn-primary">
                ▶ Start Watching
              </Link>
              <Link href="/login" className="btn-secondary">
                Create Account
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">1000+</div>
                <div className="stat-label">Episodes</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">30+</div>
                <div className="stat-label">Story Arcs</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">25+</div>
                <div className="stat-label">Years</div>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-emblem">☠️</div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="features">
        <div className="features-inner">
          <div className="section-header">
            <span className="section-tag">Why OnePiece Stream</span>
            <h2 className="section-title">Everything You Need to Sail</h2>
          </div>
          <div className="features-grid">
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
