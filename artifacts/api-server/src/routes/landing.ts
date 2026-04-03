import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>EarnLinks — Earn With Every Click</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
<style>
  :root {
    --bg: #050A05;
    --surface: #0D150D;
    --surface2: #131F13;
    --border: #1E2E1E;
    --accent: #39FF14;
    --accent2: #00FF88;
    --accent-dim: rgba(57,255,20,0.10);
    --text: #E8F5E8;
    --muted: #6B8F6B;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: 'Syne', sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    overflow-x: hidden;
  }
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 0;
    opacity: 0.6;
  }

  /* NAV */
  nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.2rem 2.5rem;
    border-bottom: 1px solid var(--border);
    background: rgba(5,10,5,0.88);
    backdrop-filter: blur(14px);
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .logo { font-size: 1.5rem; font-weight: 800; color: var(--accent); letter-spacing: -0.5px; text-decoration: none; }
  .logo span { color: var(--text); }
  .nav-links { display: flex; gap: 1rem; align-items: center; }
  .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.9rem; transition: color 0.2s; }
  .nav-links a:hover { color: var(--accent); }
  .btn {
    padding: 0.65rem 1.4rem;
    border-radius: 6px;
    border: none;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
    display: inline-block;
  }
  .btn-primary { background: var(--accent); color: #000; }
  .btn-primary:hover { background: #fff; box-shadow: 0 0 24px rgba(57,255,20,0.35); }
  .btn-outline { background: transparent; border: 1px solid var(--border); color: var(--text); }
  .btn-outline:hover { border-color: var(--accent); color: var(--accent); }
  .btn-lg { padding: 0.9rem 2rem; font-size: 1rem; }

  /* HERO */
  .hero {
    min-height: calc(100vh - 65px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 4rem 2rem;
    position: relative;
    z-index: 1;
  }
  .hero-glow {
    position: absolute;
    width: 700px;
    height: 700px;
    background: radial-gradient(circle, rgba(57,255,20,0.07) 0%, transparent 70%);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
  .hero-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    border: 1px solid var(--border);
    background: var(--accent-dim);
    color: var(--accent);
    padding: 0.35rem 1rem;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    margin-bottom: 2rem;
  }
  .hero h1 {
    font-size: clamp(2.8rem, 7vw, 5.5rem);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -2px;
    max-width: 900px;
    margin-bottom: 1.5rem;
  }
  .hero h1 em { font-style: normal; color: var(--accent); }
  .hero p {
    font-size: 1.1rem;
    color: var(--muted);
    max-width: 520px;
    line-height: 1.7;
    margin-bottom: 2.5rem;
  }
  .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }

  /* STATS */
  .stats-row {
    display: flex;
    gap: 3rem;
    margin-top: 4rem;
    flex-wrap: wrap;
    justify-content: center;
  }
  .stat-item { text-align: center; }
  .stat-item .num {
    font-size: 2rem;
    font-weight: 800;
    color: var(--accent);
    font-family: 'Space Mono', monospace;
  }
  .stat-item .label { font-size: 0.8rem; color: var(--muted); margin-top: 0.3rem; }

  /* SECTIONS */
  .section {
    padding: 5rem 2rem;
    max-width: 1100px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
  }
  .section-title {
    font-size: 2.2rem;
    font-weight: 800;
    text-align: center;
    margin-bottom: 0.5rem;
    letter-spacing: -1px;
  }
  .section-sub {
    text-align: center;
    color: var(--muted);
    margin-bottom: 3rem;
    font-size: 0.95rem;
  }
  .cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.5rem;
  }
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 2rem;
    transition: border-color 0.25s, transform 0.25s;
  }
  .card:hover { border-color: var(--accent); transform: translateY(-3px); }
  .card-icon {
    width: 48px;
    height: 48px;
    background: var(--accent-dim);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    margin-bottom: 1.2rem;
    border: 1px solid rgba(57,255,20,0.15);
  }
  .card h3 { font-size: 1.05rem; font-weight: 700; margin-bottom: 0.5rem; }
  .card p { font-size: 0.88rem; color: var(--muted); line-height: 1.6; }

  /* RATE CARD SECTION */
  .rate-section {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 3rem 2rem;
    max-width: 1100px;
    margin: 0 auto 4rem;
    position: relative;
    z-index: 1;
  }

  /* CTA SECTION */
  .cta-section {
    text-align: center;
    padding: 5rem 2rem;
    position: relative;
    z-index: 1;
  }
  .cta-section h2 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 800;
    letter-spacing: -1px;
    margin-bottom: 1rem;
  }
  .cta-section p { color: var(--muted); font-size: 1rem; margin-bottom: 2rem; }
  .cta-glow {
    position: absolute;
    width: 500px;
    height: 300px;
    background: radial-gradient(ellipse, rgba(57,255,20,0.07) 0%, transparent 70%);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }

  /* FEATURES STRIP */
  .features-strip {
    display: flex;
    gap: 0;
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
    max-width: 1100px;
    margin: 0 auto 2rem;
    position: relative;
    z-index: 1;
  }
  .feature-item {
    flex: 1;
    padding: 2rem 1.5rem;
    border-right: 1px solid var(--border);
    background: var(--surface);
    text-align: center;
    transition: background 0.2s;
  }
  .feature-item:last-child { border-right: none; }
  .feature-item:hover { background: var(--surface2); }
  .feature-item .fi-icon { font-size: 1.8rem; margin-bottom: 0.75rem; }
  .feature-item h4 { font-size: 0.95rem; font-weight: 700; margin-bottom: 0.3rem; }
  .feature-item p { font-size: 0.82rem; color: var(--muted); }

  /* FOOTER */
  footer {
    border-top: 1px solid var(--border);
    padding: 2rem 2.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
    color: var(--muted);
    font-size: 0.82rem;
    position: relative;
    z-index: 1;
  }
  footer a { color: var(--muted); text-decoration: none; }
  footer a:hover { color: var(--accent); }

  /* SCROLL ANIMATION */
  .fade-up {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .fade-up.visible { opacity: 1; transform: none; }

  @media (max-width: 768px) {
    nav { padding: 1rem 1.2rem; }
    .hero h1 { letter-spacing: -1px; }
    .features-strip { flex-direction: column; }
    .feature-item { border-right: none; border-bottom: 1px solid var(--border); }
    .feature-item:last-child { border-bottom: none; }
    footer { justify-content: center; text-align: center; }
    .stats-row { gap: 2rem; }
  }
</style>
</head>
<body>

<!-- NAV -->
<nav>
  <a href="/" class="logo">Earn<span>Links</span></a>
  <div class="nav-links">
    <a href="/login">Login</a>
    <a href="/register" class="btn btn-primary" style="padding:0.5rem 1.1rem;font-size:0.85rem;">Get Started</a>
  </div>
</nav>

<!-- HERO -->
<div class="hero">
  <div class="hero-glow"></div>
  <div class="hero-tag">🚀 Powered by Arolinks Shortener</div>
  <h1>Earn Money With<br><em>Every Click</em></h1>
  <p>Shorten your links, share them anywhere, and get paid every time someone visits. Simple, fast, and instant UPI withdrawals.</p>
  <div class="hero-btns">
    <a href="/register" class="btn btn-primary btn-lg">Start Earning Free →</a>
    <a href="/login" class="btn btn-outline btn-lg">Login to Dashboard</a>
  </div>
  <div class="stats-row">
    <div class="stat-item">
      <div class="num">₹1+</div>
      <div class="label">Per Click Earned</div>
    </div>
    <div class="stat-item">
      <div class="num">UPI</div>
      <div class="label">Instant Withdrawals</div>
    </div>
    <div class="stat-item">
      <div class="num">₹10</div>
      <div class="label">Minimum Payout</div>
    </div>
    <div class="stat-item">
      <div class="num">100%</div>
      <div class="label">Free to Join</div>
    </div>
  </div>
</div>

<!-- FEATURES STRIP -->
<div class="features-strip fade-up">
  <div class="feature-item">
    <div class="fi-icon">⚡</div>
    <h4>Instant Link Generation</h4>
    <p>Get your earn link in under a second</p>
  </div>
  <div class="feature-item">
    <div class="fi-icon">📊</div>
    <h4>Live Stats</h4>
    <p>Track clicks and earnings in real time</p>
  </div>
  <div class="feature-item">
    <div class="fi-icon">💳</div>
    <h4>UPI Withdrawals</h4>
    <p>Withdraw directly to any UPI ID</p>
  </div>
  <div class="feature-item">
    <div class="fi-icon">🔒</div>
    <h4>Secure & Reliable</h4>
    <p>JWT auth, encrypted data, always on</p>
  </div>
</div>

<!-- HOW IT WORKS -->
<div class="section fade-up">
  <div class="section-title">How It Works</div>
  <div class="section-sub">Four simple steps to start earning today</div>
  <div class="cards-grid">
    <div class="card">
      <div class="card-icon">📝</div>
      <h3>1. Create Account</h3>
      <p>Sign up for free in under 30 seconds. No credit card or verification required to get started.</p>
    </div>
    <div class="card">
      <div class="card-icon">🔗</div>
      <h3>2. Generate Your Link</h3>
      <p>Paste any URL and we create a unique monetized earn link for you via the Arolinks shortener API.</p>
    </div>
    <div class="card">
      <div class="card-icon">📣</div>
      <h3>3. Share &amp; Earn</h3>
      <p>Share your link on WhatsApp, Telegram, social media, or anywhere. Earn every time someone clicks.</p>
    </div>
    <div class="card">
      <div class="card-icon">💸</div>
      <h3>4. Withdraw to UPI</h3>
      <p>Hit ₹10 minimum and withdraw straight to your UPI account. Fast, guaranteed payouts.</p>
    </div>
  </div>
</div>

<!-- RATE CARD -->
<div class="rate-section fade-up">
  <div class="section-title" style="margin-bottom:0.5rem;">Earnings</div>
  <div class="section-sub">You earn every time someone clicks your link</div>
  <div class="cards-grid" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr))">
    <div class="card" style="text-align:center;background:var(--surface2);">
      <div style="font-size:2rem;margin-bottom:0.5rem;">🇮🇳</div>
      <div style="font-size:1.6rem;font-weight:800;color:var(--accent);font-family:'Space Mono',monospace;margin-bottom:0.3rem;">₹1+</div>
      <p style="font-weight:600;color:var(--text);">India</p>
      <p style="font-size:0.78rem;margin-top:0.3rem;">Per click earned</p>
    </div>
    <div class="card" style="text-align:center;background:var(--surface2);">
      <div style="font-size:2rem;margin-bottom:0.5rem;">⚡</div>
      <div style="font-size:1.6rem;font-weight:800;color:var(--accent);font-family:'Space Mono',monospace;margin-bottom:0.3rem;">₹10</div>
      <p style="font-weight:600;color:var(--text);">Min. Withdrawal</p>
      <p style="font-size:0.78rem;margin-top:0.3rem;">Very low threshold</p>
    </div>
    <div class="card" style="text-align:center;background:var(--surface2);">
      <div style="font-size:2rem;margin-bottom:0.5rem;">📲</div>
      <div style="font-size:1.6rem;font-weight:800;color:var(--accent);font-family:'Space Mono',monospace;margin-bottom:0.3rem;">UPI</div>
      <p style="font-weight:600;color:var(--text);">Payout Method</p>
      <p style="font-size:0.78rem;margin-top:0.3rem;">Any UPI ID accepted</p>
    </div>
    <div class="card" style="text-align:center;background:var(--surface2);">
      <div style="font-size:2rem;margin-bottom:0.5rem;">🕐</div>
      <div style="font-size:1.6rem;font-weight:800;color:var(--accent);font-family:'Space Mono',monospace;margin-bottom:0.3rem;">24hr</div>
      <p style="font-weight:600;color:var(--text);">Processing Time</p>
      <p style="font-size:0.78rem;margin-top:0.3rem;">Admin reviews same day</p>
    </div>
  </div>
</div>

<!-- CTA -->
<div class="cta-section fade-up">
  <div class="cta-glow"></div>
  <h2>Ready to Start<br><em style="font-style:normal;color:var(--accent);">Earning?</em></h2>
  <p>Join EarnLinks today — it's completely free and takes less than a minute.</p>
  <a href="/register" class="btn btn-primary btn-lg">Create Free Account →</a>
</div>

<!-- FOOTER -->
<footer>
  <div><span style="color:var(--accent);font-weight:800;">EarnLinks</span> — Powered by Arolinks API</div>
  <div style="display:flex;gap:1.5rem;">
    <a href="/login">Login</a>
    <a href="/register">Register</a>
    <a href="/admin">Admin</a>
  </div>
  <div>© 2025 EarnLinks. All rights reserved.</div>
</footer>

<script>
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
</script>
</body>
</html>`);
});

export default router;
