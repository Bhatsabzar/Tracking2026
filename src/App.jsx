import { SupabaseDevStatus } from './components/SupabaseDevStatus.jsx'
import './App.css'

const features = [
  {
    title: 'Live activity',
    description:
      'See movements and milestones as they happen with low-latency updates and clear timelines.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: 'Unified dashboard',
    description:
      'One place for goals, owners, and status. Filter by team, date range, or custom tags.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </svg>
    ),
  },
  {
    title: 'Exports & API',
    description:
      'CSV, webhooks, and a clean REST API so Tracking fits the tools you already use.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 9l5-5 5 5M12 4v12" />
      </svg>
    ),
  },
]

function App() {
  return (
    <div className="page">
      <header className="header">
        <a className="logo" href="#top">
          <span className="logo-mark" aria-hidden />
          Tracking
        </a>
        <nav className="nav" aria-label="Primary">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#cta">Pricing</a>
        </nav>
        <div className="header-actions">
          <a className="btn btn-ghost" href="#signin">
            Sign in
          </a>
          <a className="btn btn-primary" href="#cta">
            Get started
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <p className="eyebrow">Tracking for teams · 2026</p>
          <h1 id="hero-title" className="hero-title">
            Know where every initiative stands—without another spreadsheet.
          </h1>
          <p className="hero-lede">
            Tracking brings goals, owners, and updates into one calm dashboard. Ship faster with
            less status noise.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary btn-lg" href="#cta">
              Start free trial
            </a>
            <a className="btn btn-outline btn-lg" href="#how">
              See how it works
            </a>
          </div>
          <div className="hero-panel" role="img" aria-label="Sample tracking dashboard preview">
            <div className="hero-panel-chrome">
              <span />
              <span />
              <span />
            </div>
            <div className="hero-panel-body">
              <div className="mock-sidebar">
                <div className="mock-line short" />
                <div className="mock-line" />
                <div className="mock-line" />
                <div className="mock-line short" />
              </div>
              <div className="mock-main">
                <div className="mock-cards">
                  <div className="mock-card">
                    <span className="mock-pill done">On track</span>
                    <div className="mock-line title" />
                    <div className="mock-line" />
                  </div>
                  <div className="mock-card">
                    <span className="mock-pill warn">At risk</span>
                    <div className="mock-line title" />
                    <div className="mock-line" />
                  </div>
                  <div className="mock-card">
                    <span className="mock-pill">Planned</span>
                    <div className="mock-line title" />
                    <div className="mock-line" />
                  </div>
                </div>
                <div className="mock-chart" aria-hidden>
                  <div className="mock-bar" style={{ height: '40%' }} />
                  <div className="mock-bar" style={{ height: '65%' }} />
                  <div className="mock-bar" style={{ height: '50%' }} />
                  <div className="mock-bar" style={{ height: '85%' }} />
                  <div className="mock-bar" style={{ height: '55%' }} />
                  <div className="mock-bar" style={{ height: '72%' }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="stats" aria-label="Highlights">
          <ul>
            <li>
              <strong>Real-time</strong>
              <span>synced views for every teammate</span>
            </li>
            <li>
              <strong>Minutes, not days</strong>
              <span>to import goals from CSV or API</span>
            </li>
            <li>
              <strong>Built for clarity</strong>
              <span>fewer meetings, clearer ownership</span>
            </li>
          </ul>
        </section>

        <section className="features" id="features" aria-labelledby="features-title">
          <div className="section-head">
            <h2 id="features-title">Everything you need to stay aligned</h2>
            <p>
              From weekly check-ins to executive summaries, Tracking keeps the signal high and the
              noise low.
            </p>
          </div>
          <ul className="feature-grid">
            {features.map((f) => (
              <li key={f.title} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="how" id="how" aria-labelledby="how-title">
          <div className="how-inner">
            <div className="how-copy">
              <h2 id="how-title">How it works</h2>
              <ol className="steps">
                <li>
                  <span className="step-num">1</span>
                  <div>
                    <strong>Connect your work</strong>
                    <p>Import initiatives or connect tools—no rigid templates required.</p>
                  </div>
                </li>
                <li>
                  <span className="step-num">2</span>
                  <div>
                    <strong>Assign owners &amp; dates</strong>
                    <p>Everyone sees the same source of truth, updated automatically.</p>
                  </div>
                </li>
                <li>
                  <span className="step-num">3</span>
                  <div>
                    <strong>Share the story</strong>
                    <p>Export snapshots or embed read-only views for stakeholders.</p>
                  </div>
                </li>
              </ol>
            </div>
            <div className="how-aside" aria-hidden>
              <div className="how-glow" />
            </div>
          </div>
        </section>

        <section className="cta" id="cta" aria-labelledby="cta-title">
          <div className="cta-card">
            <h2 id="cta-title">Ready to try Tracking?</h2>
            <p>14-day trial. No card required for the workspace sandbox.</p>
            <form
              className="cta-form"
              onSubmit={(e) => {
                e.preventDefault()
              }}
            >
              <label htmlFor="email" className="sr-only">
                Work email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                className="cta-input"
              />
              <button type="submit" className="btn btn-primary">
                Request access
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Tracking</span>
        <SupabaseDevStatus />
        <span className="footer-links">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </span>
      </footer>
    </div>
  )
}

export default App
