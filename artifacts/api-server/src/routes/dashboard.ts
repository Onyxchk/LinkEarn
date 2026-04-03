import { Router } from "express";
import { authMiddleware, type AuthRequest } from "../middleware/auth";
import { db } from "@workspace/db";
import { linksTable } from "@workspace/db/schema";
import { eq, desc, count, sum } from "drizzle-orm";
import crypto from "crypto";
import axios from "axios";
import { sidebarLayout } from "../lib/layout";

const router = Router();
const AROLINKS_API_KEY = process.env.AROLINKS_API_KEY || "be1b1022b77bc5681c03c305bfa1f971910ee34d";
const SITE_URL = process.env.SITE_URL || "";

function getSiteUrl(req: AuthRequest): string {
  if (SITE_URL) return SITE_URL;
  const proto = req.headers["x-forwarded-proto"] || req.protocol || "https";
  const host = req.headers["x-forwarded-host"] || req.headers.host || "";
  return `${proto}://${host}`;
}

router.get("/dashboard", authMiddleware, async (req: AuthRequest, res) => {
  const [links, [{ total: totalLinks }], [{ earned: totalEarned }]] = await Promise.all([
    db.select().from(linksTable).where(eq(linksTable.userId, req.user!.id)).orderBy(desc(linksTable.createdAt)).limit(20),
    db.select({ total: count() }).from(linksTable).where(eq(linksTable.userId, req.user!.id)),
    db.select({ earned: sum(linksTable.amountEarned) }).from(linksTable).where(eq(linksTable.userId, req.user!.id)),
  ]);

  const usedLinks = links.filter(l => l.status === "used").length;
  const balance = Number(req.user!.balance);
  const earned = Number(totalEarned || 0);

  const tableRows = links.length === 0
    ? `<tr><td colspan="5">
        <div class="empty">
          <span class="empty-icon">🔗</span>
          <div style="font-size:14px;font-weight:600;color:var(--text-muted);">No links yet</div>
          <p>Generate your first earn link above and start sharing!</p>
        </div>
       </td></tr>`
    : links.map((link, i) => `
    <tr style="animation:fade-in 0.3s ease ${i * 0.04}s both;">
      <td>
        <div style="display:flex;align-items:center;gap:8px;">
          <div style="width:28px;height:28px;border-radius:8px;background:var(--accent-dim);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2.5"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          </div>
          <a href="${link.shortUrl}" target="_blank" class="mono text-accent" style="font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:220px;display:block;transition:opacity 0.15s;" onmouseover="this.style.opacity='0.7'" onmouseout="this.style.opacity='1'">
            ${link.shortUrl}
          </a>
        </div>
      </td>
      <td>
        <button onclick="copyToClipboard('${link.shortUrl}', this)" style="background:var(--surface2);border:1px solid var(--border);color:var(--text-muted);padding:4px 10px;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;font-family:inherit;transition:all 0.15s;" onmouseover="this.style.borderColor='var(--accent)';this.style.color='var(--accent)'" onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--text-muted)'">
          Copy
        </button>
      </td>
      <td><span class="badge ${link.status === 'used' ? 'badge-green' : 'badge-amber'}">${link.status === 'used' ? 'Earned' : 'Pending'}</span></td>
      <td class="text-muted" style="font-size:12px;">${new Date(link.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
      <td class="${link.status === 'used' ? 'text-green fw-bold' : 'text-muted'}" style="font-variant-numeric:tabular-nums;">₹${Number(link.amountEarned).toFixed(2)}</td>
    </tr>`).join("");

  const content = `
    <div class="stat-grid">
      <div class="stat-card" style="--stat-color:var(--green);">
        <div class="stat-icon" style="background:var(--green-dim);">💰</div>
        <div class="stat-label">Available Balance</div>
        <div class="stat-value green">₹${balance.toFixed(2)}</div>
        <div class="stat-hint"><a href="/withdrawal" style="color:var(--accent);font-size:11px;font-weight:600;">Withdraw →</a></div>
      </div>
      <div class="stat-card" style="--stat-color:var(--accent);">
        <div class="stat-icon" style="background:var(--accent-dim);">🔗</div>
        <div class="stat-label">Total Links</div>
        <div class="stat-value accent">${totalLinks}</div>
        <div class="stat-hint">${usedLinks} earned</div>
      </div>
      <div class="stat-card" style="--stat-color:var(--amber);">
        <div class="stat-icon" style="background:var(--amber-dim);">⚡</div>
        <div class="stat-label">Links Clicked</div>
        <div class="stat-value amber">${usedLinks}</div>
        <div class="stat-hint">of ${totalLinks} total</div>
      </div>
      <div class="stat-card" style="--stat-color:var(--green);">
        <div class="stat-icon" style="background:var(--green-dim);">📈</div>
        <div class="stat-label">Total Earned</div>
        <div class="stat-value green">₹${earned.toFixed(2)}</div>
        <div class="stat-hint">All time earnings</div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Generate Earn Link
      </div>
      <p style="font-size:13px;color:var(--text-muted);margin-bottom:20px;line-height:1.6;">
        Click <strong style="color:var(--text);">Generate</strong> to get a unique monetized link. Share it anywhere — every click earns you money instantly.
      </p>
      <div class="gen-area">
        <button id="genBtn" class="btn btn-primary" style="width:auto;padding:11px 24px;">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Generate Link
        </button>
      </div>
      <div class="gen-result" id="result">
        <input id="shortUrl" readonly placeholder="Your earn link will appear here...">
        <button class="copy-btn" onclick="copyGenUrl()">
          📋 Copy Link
        </button>
      </div>
      <div class="error-msg" id="error"></div>
    </div>

    <div class="card" style="margin-top:20px;">
      <div class="card-title" style="justify-content:space-between;">
        <span style="display:flex;align-items:center;gap:8px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          Your Links
        </span>
        <span style="font-size:11px;font-weight:500;color:var(--text-muted);">${links.length} shown</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Short Link</th>
              <th>Action</th>
              <th>Status</th>
              <th>Created</th>
              <th>Earned</th>
            </tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
      </div>
    </div>

    <script>
      document.getElementById('genBtn').onclick = async () => {
        const btn = document.getElementById('genBtn');
        const orig = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg> Generating...';
        document.getElementById('error').style.display = 'none';
        document.getElementById('result').style.display = 'none';
        try {
          const res = await fetch('/api/generate-link', { method: 'POST' });
          const data = await res.json();
          if (data.success) {
            document.getElementById('shortUrl').value = data.shortUrl;
            document.getElementById('result').style.display = 'flex';
            showToast('✅ Link generated! Start sharing.', 'success');
            setTimeout(() => location.reload(), 3000);
          } else throw new Error(data.error || 'Generation failed');
        } catch(e) {
          document.getElementById('error').textContent = e.message;
          document.getElementById('error').style.display = 'block';
          showToast('❌ ' + e.message, 'error');
        } finally {
          btn.disabled = false;
          btn.innerHTML = orig;
        }
      };

      function copyGenUrl() {
        const val = document.getElementById('shortUrl').value;
        navigator.clipboard.writeText(val).then(() => {
          const btn = event.target.closest('.copy-btn');
          btn.textContent = '✅ Copied!';
          showToast('Link copied to clipboard!', 'success');
          setTimeout(() => btn.textContent = '📋 Copy Link', 2000);
        });
      }

      function copyToClipboard(text, btn) {
        navigator.clipboard.writeText(text).then(() => {
          const orig = btn.textContent;
          btn.textContent = 'Copied!';
          btn.style.borderColor = 'var(--green)';
          btn.style.color = 'var(--green)';
          showToast('Link copied!', 'success');
          setTimeout(() => {
            btn.textContent = orig;
            btn.style.borderColor = '';
            btn.style.color = '';
          }, 2000);
        });
      }
    </script>
  `;

  res.send(sidebarLayout({
    title: `Hi, ${req.user!.username} 👋`,
    subtitle: "Generate links, share them, and track your earnings below.",
    balance: balance.toFixed(2),
    username: req.user!.username,
    activePage: "dashboard",
    content,
  }));
});

router.post("/api/generate-link", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const randomCode = crypto.randomBytes(16).toString("hex");
    const siteUrl = getSiteUrl(req);
    const earnUrl = `${siteUrl}/earn/${req.user!.id}?user=${randomCode}`;
    const apiUrl = `https://arolinks.com/api?api=${AROLINKS_API_KEY}&url=${encodeURIComponent(earnUrl)}&format=text`;
    const response = await axios.get(apiUrl, { timeout: 8000 });
    const shortUrl = String(response.data).trim();
    if (!shortUrl || shortUrl.toLowerCase().includes("error")) throw new Error("Link shortening failed. Please try again.");
    await db.insert(linksTable).values({ userId: req.user!.id, randomCode, earnUrl, shortUrl });
    res.json({ success: true, shortUrl });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ success: false, error: msg });
  }
});

export default router;
