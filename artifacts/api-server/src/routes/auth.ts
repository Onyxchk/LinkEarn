import { Router, type IRouter } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db/schema";
import { eq, or } from "drizzle-orm";
import { baseStyles } from "../lib/layout";

const router: IRouter = Router();
const JWT_SECRET = process.env.JWT_SECRET || "super_secret_jwt_key_change_me";

function authPage(opts: { title: string; subtitle: string; error?: string; formHtml: string; footerHtml: string }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<title>${opts.title} — EarnLinks</title>
${baseStyles}
<style>
  .auth-split {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  .auth-panel {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 48px 56px;
    background: var(--bg);
    background-image:
      radial-gradient(ellipse 700px 500px at 30% 60%, rgba(124,106,247,0.07) 0%, transparent 70%),
      radial-gradient(ellipse 400px 300px at 80% 10%, rgba(34,197,94,0.04) 0%, transparent 60%);
  }
  .auth-inner { width: 100%; max-width: 400px; }
  .auth-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 40px;
  }
  .auth-brand-logo {
    font-size: 20px;
    font-weight: 900;
    letter-spacing: -0.6px;
    color: var(--text);
  }
  .auth-brand-logo span { color: var(--accent); }
  .auth-brand-back {
    margin-left: auto;
    font-size: 12px;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    gap: 4px;
    transition: color 0.15s;
  }
  .auth-brand-back:hover { color: var(--text); }
  .auth-heading {
    font-size: 28px;
    font-weight: 900;
    letter-spacing: -1px;
    color: var(--text);
    margin-bottom: 8px;
    line-height: 1.15;
  }
  .auth-heading-sub { font-size: 14px; color: var(--text-muted); margin-bottom: 32px; line-height: 1.5; }
  .error-banner {
    display: flex;
    align-items: center;
    gap: 10px;
    background: var(--red-dim);
    border: 1px solid rgba(244,63,94,0.22);
    border-radius: 10px;
    padding: 12px 16px;
    margin-bottom: 20px;
    font-size: 13px;
    color: var(--red);
  }
  .auth-feature-panel {
    background: var(--surface);
    border-left: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 56px 48px;
    position: relative;
    overflow: hidden;
  }
  .auth-feature-panel::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background:
      radial-gradient(ellipse 500px 500px at 70% 40%, rgba(124,106,247,0.09) 0%, transparent 70%),
      radial-gradient(ellipse 300px 300px at 20% 80%, rgba(34,197,94,0.05) 0%, transparent 60%);
    pointer-events: none;
  }
  .feature-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: var(--accent-dim);
    border: 1px solid rgba(124,106,247,0.2);
    color: var(--accent);
    padding: 6px 14px;
    border-radius: 100px;
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.4px;
    margin-bottom: 28px;
  }
  .feature-headline {
    font-size: 34px;
    font-weight: 900;
    letter-spacing: -1.5px;
    color: var(--text);
    text-align: center;
    line-height: 1.15;
    margin-bottom: 14px;
  }
  .feature-headline em { font-style: normal; color: var(--accent); }
  .feature-desc {
    font-size: 14px;
    color: var(--text-muted);
    text-align: center;
    line-height: 1.7;
    max-width: 320px;
    margin-bottom: 40px;
  }
  .feature-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    width: 100%;
    max-width: 340px;
  }
  .feature-stat {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px;
    text-align: center;
    transition: border-color 0.2s;
  }
  .feature-stat:hover { border-color: var(--border-hover); }
  .feature-stat .num {
    font-size: 22px;
    font-weight: 900;
    color: var(--accent);
    letter-spacing: -0.8px;
    margin-bottom: 4px;
  }
  .feature-stat .lbl { font-size: 11px; color: var(--text-muted); font-weight: 500; }
  @media (max-width: 800px) {
    .auth-split { grid-template-columns: 1fr; }
    .auth-feature-panel { display: none; }
    .auth-panel { padding: 32px 24px; }
  }
</style>
</head>
<body>
<div class="auth-split">
  <div class="auth-panel">
    <div class="auth-inner animate-in">
      <div class="auth-brand">
        <div class="auth-brand-logo">Earn<span>Links</span></div>
        <a href="/" class="auth-brand-back">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          Home
        </a>
      </div>
      <div class="auth-heading">${opts.title}</div>
      <div class="auth-heading-sub">${opts.subtitle}</div>
      ${opts.error ? `<div class="error-banner"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>${opts.error}</div>` : ''}
      ${opts.formHtml}
      <div class="auth-link">${opts.footerHtml}</div>
    </div>
  </div>

  <div class="auth-feature-panel">
    <div class="feature-badge">🚀 Powered by Arolinks API</div>
    <div class="feature-headline">Earn Money With<br><em>Every Click</em></div>
    <div class="feature-desc">
      Shorten links, share them anywhere, and earn real money every time someone clicks. Withdraw instantly to your UPI.
    </div>
    <div class="feature-stats">
      <div class="feature-stat">
        <div class="num">₹1+</div>
        <div class="lbl">Per Click</div>
      </div>
      <div class="feature-stat">
        <div class="num">₹10</div>
        <div class="lbl">Min. Payout</div>
      </div>
      <div class="feature-stat">
        <div class="num">UPI</div>
        <div class="lbl">Withdrawal</div>
      </div>
      <div class="feature-stat">
        <div class="num">Free</div>
        <div class="lbl">To Join</div>
      </div>
    </div>
  </div>
</div>
</body>
</html>`;
}

const loginForm = (username = '') => `
<form method="POST" action="/login" autocomplete="on">
  <div class="field">
    <label>Email address</label>
    <input type="email" name="email" placeholder="you@example.com" autocomplete="email" value="${username}" required>
  </div>
  <div class="field">
    <label>Password</label>
    <input type="password" name="password" placeholder="••••••••" autocomplete="current-password" required>
  </div>
  <button type="submit" class="btn btn-primary" style="margin-top:20px;">
    Sign in →
  </button>
</form>`;

const registerForm = (vals: Record<string, string> = {}) => `
<form method="POST" action="/register" autocomplete="on">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
    <div class="field" style="margin-bottom:0;">
      <label>Username</label>
      <input type="text" name="username" placeholder="yourname" autocomplete="username" value="${vals.username || ''}" required>
    </div>
    <div class="field" style="margin-bottom:0;">
      <label>Email</label>
      <input type="email" name="email" placeholder="you@example.com" autocomplete="email" value="${vals.email || ''}" required>
    </div>
  </div>
  <div class="field" style="margin-top:14px;">
    <label>Password</label>
    <input type="password" name="password" placeholder="Min. 6 characters" autocomplete="new-password" required>
  </div>
  <div class="field">
    <label>Confirm password</label>
    <input type="password" name="confirmPassword" placeholder="••••••••" autocomplete="new-password" required>
  </div>
  <button type="submit" class="btn btn-primary" style="margin-top:20px;">
    Create free account →
  </button>
</form>`;

router.get("/login", (_req, res) => {
  res.send(authPage({
    title: "Welcome back",
    subtitle: "Sign in to your account to continue earning.",
    formHtml: loginForm(),
    footerHtml: `Don't have an account? <a href="/register">Create one free</a>`,
  }));
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body as { email: string; password: string };
  const [user] = await db.select().from(usersTable).where(eq(usersTable.email, email));
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.send(authPage({
      title: "Welcome back",
      subtitle: "Sign in to your account to continue earning.",
      error: "Invalid email or password. Please try again.",
      formHtml: loginForm(email),
      footerHtml: `Don't have an account? <a href="/register">Create one free</a>`,
    }));
  }
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" });
  res.cookie("token", token, { httpOnly: true });
  res.redirect(user.role === "admin" ? "/admin" : "/dashboard");
});

router.get("/register", (_req, res) => {
  res.send(authPage({
    title: "Create account",
    subtitle: "Join EarnLinks and start earning with every click.",
    formHtml: registerForm(),
    footerHtml: `Already have an account? <a href="/login">Sign in</a>`,
  }));
});

router.post("/register", async (req, res) => {
  const { username, email, password, confirmPassword } = req.body as {
    username: string; email: string; password: string; confirmPassword: string;
  };
  if (!username || !email || !password) {
    return res.send(authPage({
      title: "Create account",
      subtitle: "Join EarnLinks and start earning with every click.",
      error: "Please fill in all fields.",
      formHtml: registerForm({ username, email }),
      footerHtml: `Already have an account? <a href="/login">Sign in</a>`,
    }));
  }
  if (password !== confirmPassword) {
    return res.send(authPage({
      title: "Create account",
      subtitle: "Join EarnLinks and start earning with every click.",
      error: "Passwords do not match. Please try again.",
      formHtml: registerForm({ username, email }),
      footerHtml: `Already have an account? <a href="/login">Sign in</a>`,
    }));
  }
  if (password.length < 6) {
    return res.send(authPage({
      title: "Create account",
      subtitle: "Join EarnLinks and start earning with every click.",
      error: "Password must be at least 6 characters.",
      formHtml: registerForm({ username, email }),
      footerHtml: `Already have an account? <a href="/login">Sign in</a>`,
    }));
  }
  const existing = await db.select().from(usersTable).where(
    or(eq(usersTable.email, email), eq(usersTable.username, username))
  );
  if (existing.length > 0) {
    return res.send(authPage({
      title: "Create account",
      subtitle: "Join EarnLinks and start earning with every click.",
      error: "An account with this email or username already exists.",
      formHtml: registerForm({ username, email }),
      footerHtml: `Already have an account? <a href="/login">Sign in</a>`,
    }));
  }
  const hashed = await bcrypt.hash(password, 10);
  const [user] = await db.insert(usersTable).values({ username, email, password: hashed }).returning();
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" });
  res.cookie("token", token, { httpOnly: true });
  res.redirect("/dashboard");
});

router.get("/logout", (_req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
});

export default router;
