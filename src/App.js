import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink: #1a1a2e;
    --paper: #f5f0e8;
    --accent: #c9472f;
    --muted: #7a7060;
    --serif: 'DM Serif Display', Georgia, serif;
    --sans: 'DM Sans', sans-serif;
  }

  body {
    background: var(--paper);
    color: var(--ink);
    font-family: var(--sans);
    min-height: 100vh;
  }

  /* NAV */
  nav {
    position: sticky;
    top: 0;
    z-index: 100;
    background: var(--ink);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 3rem;
    height: 64px;
    box-shadow: 0 2px 12px rgba(0,0,0,0.25);
  }

  .nav-brand {
    font-family: var(--serif);
    font-size: 1.35rem;
    color: var(--paper);
    letter-spacing: 0.02em;
  }

  .nav-brand span { color: var(--accent); }

  .nav-links {
    display: flex;
    gap: 2rem;
    list-style: none;
  }

  .nav-links a {
    font-family: var(--sans);
    font-size: 0.875rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-decoration: none;
    color: rgba(245,240,232,0.6);
    transition: color 0.2s;
    padding-bottom: 2px;
    border-bottom: 1px solid transparent;
  }

  .nav-links a:hover { color: var(--paper); }
  .nav-links a.active { color: var(--accent); border-bottom-color: var(--accent); }

  /* PAGE WRAPPER */
  .page {
    max-width: 820px;
    margin: 0 auto;
    padding: 5rem 2rem 4rem;
    animation: fadeUp 0.45s ease both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* EYEBROW */
  .eyebrow {
    font-family: var(--sans);
    font-size: 0.7rem;
    font-weight: 500;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 0.75rem;
  }

  /* HEADINGS */
  h1 {
    font-family: var(--serif);
    font-size: clamp(2.8rem, 6vw, 4.5rem);
    line-height: 1.1;
    color: var(--ink);
    margin-bottom: 1.5rem;
  }

  h1 em {
    font-style: italic;
    color: var(--accent);
  }

  h2 {
    font-family: var(--serif);
    font-size: 1.6rem;
    margin-bottom: 0.75rem;
  }

  /* DIVIDER */
  .rule {
    width: 48px;
    height: 2px;
    background: var(--accent);
    margin: 2rem 0;
  }

  /* BODY TEXT */
  p {
    font-size: 1.05rem;
    line-height: 1.75;
    color: #3a3530;
    max-width: 60ch;
    margin-bottom: 1.25rem;
  }

  /* CARD GRID */
  .card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.25rem;
    margin-top: 2.5rem;
  }

  .card {
    background: white;
    border: 1px solid rgba(26,26,46,0.08);
    border-radius: 4px;
    padding: 1.5rem 1.25rem;
    box-shadow: 0 1px 4px rgba(0,0,0,0.05);
    transition: transform 0.2s, box-shadow 0.2s;
  }

  .card:hover { transform: translateY(-3px); box-shadow: 0 6px 18px rgba(0,0,0,0.1); }

  .card-icon { font-size: 1.6rem; margin-bottom: 0.75rem; }
  .card h3 { font-family: var(--serif); font-size: 1.1rem; margin-bottom: 0.4rem; }
  .card p { font-size: 0.9rem; margin: 0; }

  /* TEAM BLOCK */
  .team {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    margin-top: 2rem;
  }

  .member {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    background: white;
    border: 1px solid rgba(26,26,46,0.08);
    border-radius: 4px;
    padding: 1.25rem;
  }

  .avatar {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: var(--ink);
    color: var(--paper);
    font-family: var(--serif);
    font-size: 1.25rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .member-info h3 { font-family: var(--serif); font-size: 1rem; margin-bottom: 0.2rem; }
  .member-info p { font-size: 0.85rem; color: var(--muted); margin: 0; }

  /* CONTACT FORM */
  .contact-form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    margin-top: 2rem;
    max-width: 520px;
  }

  .field label {
    display: block;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 0.4rem;
  }

  .field input,
  .field textarea {
    width: 100%;
    border: 1px solid rgba(26,26,46,0.2);
    border-radius: 3px;
    padding: 0.75rem 1rem;
    font-family: var(--sans);
    font-size: 0.95rem;
    background: white;
    color: var(--ink);
    outline: none;
    transition: border-color 0.2s;
    resize: vertical;
  }

  .field input:focus,
  .field textarea:focus { border-color: var(--accent); }

  .btn {
    display: inline-block;
    background: var(--accent);
    color: white;
    border: none;
    border-radius: 3px;
    padding: 0.8rem 2rem;
    font-family: var(--sans);
    font-size: 0.85rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
    align-self: flex-start;
  }

  .btn:hover { background: #a83826; transform: translateY(-1px); }

  /* SENT NOTICE */
  .sent-notice {
    background: #edfaf3;
    border: 1px solid #6fcf97;
    border-radius: 4px;
    padding: 1rem 1.25rem;
    color: #1a6e3a;
    font-size: 0.95rem;
    margin-top: 1rem;
  }
`;

function NavLink({ to, children }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <li>
      <Link to={to} className={isActive ? "active" : ""}>{children}</Link>
    </li>
  );
}

function Navbar() {
  return (
    <nav>
      <div className="nav-brand">my<span>.</span>app</div>
      <ul className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </ul>
    </nav>
  );
}

function Home() {
  return (
    <div className="page" key="home">
      <p className="eyebrow">Welcome</p>
      <h1>Ideas worth<br /><em>building.</em></h1>
      <div className="rule" />
      <p>This is a single-page application built with React and React Router. Navigation is instant — no full page reloads, just smooth client-side transitions.</p>
      <p>Explore the pages using the navigation bar above.</p>
      <div className="card-grid">
        {[
          { icon: "⚡", title: "Fast Navigation", desc: "Client-side routing keeps everything snappy." },
          { icon: "🧩", title: "Functional Components", desc: "Modern React hooks and functional patterns." },
          { icon: "🗺️", title: "React Router", desc: "BrowserRouter, Routes, Route, and Link at work." },
        ].map(c => (
          <div className="card" key={c.title}>
            <div className="card-icon">{c.icon}</div>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="page" key="about">
      <p className="eyebrow">Our Story</p>
      <h1>Who we <em>are.</em></h1>
      <div className="rule" />
      <p>We're a small team of developers and designers who believe the web should be fast, accessible, and beautiful. This app is a demonstration of those values in practice.</p>
      <p>Every page you visit here is rendered client-side — the browser never makes a full round-trip to the server for a new HTML document.</p>
      <div className="team">
        {[
          { init: "A", name: "Alex Rivera", role: "Lead Developer" },
          { init: "M", name: "Maya Chen", role: "UI / UX Designer" },
          { init: "J", name: "Jordan Park", role: "Product Manager" },
        ].map(m => (
          <div className="member" key={m.name}>
            <div className="avatar">{m.init}</div>
            <div className="member-info">
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    if (form.name && form.email && form.message) setSent(true);
  };

  return (
    <div className="page" key="contact">
      <p className="eyebrow">Get in Touch</p>
      <h1>Let's <em>talk.</em></h1>
      <div className="rule" />
      <p>Have a question or want to work together? Fill in the form below and we'll get back to you shortly.</p>
      {!sent ? (
        <div className="contact-form">
          <div className="field">
            <label>Name</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
          </div>
          <div className="field">
            <label>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
          </div>
          <div className="field">
            <label>Message</label>
            <textarea name="message" rows={5} value={form.message} onChange={handleChange} placeholder="What's on your mind?" />
          </div>
          <button className="btn" onClick={handleSubmit}>Send Message</button>
        </div>
      ) : (
        <div className="sent-notice">✓ Thanks, {form.name}! Your message has been sent.</div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <>
      <style>{styles}</style>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
