import { Router } from "express";
import { authMiddleware, type AuthRequest } from "../middleware/auth";
import { db } from "@workspace/db";
import { withdrawalsTable, usersTable, transactionsTable } from "@workspace/db/schema";
import { eq, desc } from "drizzle-orm";
import { sidebarLayout } from "../lib/layout";

const router = Router();

router.get("/withdrawal", authMiddleware, async (req: AuthRequest, res) => {
  const withdrawals = await db.select().from(withdrawalsTable)
    .where(eq(withdrawalsTable.userId, req.user!.id))
    .orderBy(desc(withdrawalsTable.requestedAt));

  const hasUpi = !!req.user!.upiId;
  const balance = Number(req.user!.balance);

  const historyRows = withdrawals.length === 0
    ? `<tr><td colspan="4"><div class="empty"><div class="empty-icon">💸</div>No withdrawals yet.</div></td></tr>`
    : withdrawals.map(w => `
    <tr>
      <td class="fw-bold">₹${Number(w.amount).toFixed(2)}</td>
      <td class="mono text-muted">${w.upiId}</td>
      <td><span class="badge ${w.status === 'approved' ? 'badge-green' : w.status === 'rejected' ? 'badge-red' : 'badge-amber'}">${w.status}</span></td>
      <td class="text-muted">${new Date(w.requestedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
    </tr>`).join("");

  const content = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;max-width:800px;">
      <div class="card">
        <div class="card-title">Request withdrawal</div>
        ${!hasUpi ? `<div style="background:var(--amber-dim);border:1px solid rgba(245,158,11,0.2);border-radius:var(--radius-sm);padding:12px 14px;margin-bottom:16px;font-size:13px;color:var(--amber);">
          Add your UPI ID in <a href="/profile" style="color:var(--amber);text-decoration:underline;">Profile</a> before withdrawing.
        </div>` : ""}
        <div style="margin-bottom:20px;">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:var(--text-muted);">Available balance</div>
          <div style="font-size:32px;font-weight:900;color:var(--green);letter-spacing:-1px;margin-top:4px;">₹${balance.toFixed(2)}</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Minimum withdrawal: ₹10</div>
        </div>
        <form method="POST" action="/withdrawal/request">
          <div class="field">
            <label>Amount (₹)</label>
            <input type="number" step="0.01" min="10" max="${balance}" name="amount" placeholder="Enter amount" required ${!hasUpi ? 'disabled' : ''}>
          </div>
          <div class="field">
            <label>UPI ID</label>
            <input type="text" name="upiId" value="${req.user!.upiId || ""}" placeholder="yourname@upi" ${!hasUpi ? 'required' : ''}>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;margin-top:4px;" ${balance < 10 ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
            Request withdrawal
          </button>
        </form>
      </div>

      <div class="card">
        <div class="card-title">History</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Amount</th><th>UPI</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>${historyRows}</tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  res.send(sidebarLayout({
    title: "Withdraw",
    subtitle: "Request a payout to your UPI account.",
    balance: balance.toFixed(2),
    username: req.user!.username,
    activePage: "withdrawal",
    content,
  }));
});

router.post("/withdrawal/request", authMiddleware, async (req: AuthRequest, res) => {
  const amount = parseFloat(req.body.amount as string);
  const upiId = (req.body.upiId as string) || req.user!.upiId;
  if (isNaN(amount) || amount < 10) return res.redirect("/withdrawal");
  if (amount > Number(req.user!.balance)) return res.redirect("/withdrawal");
  if (!upiId) return res.redirect("/withdrawal");

  const newBalance = Number(req.user!.balance) - amount;
  await Promise.all([
    db.update(usersTable)
      .set({ balance: String(newBalance) })
      .where(eq(usersTable.id, req.user!.id)),
    db.insert(transactionsTable).values({
      userId: req.user!.id,
      amount: String(amount),
      type: "debit",
      description: `Withdrawal requested to ${upiId}`,
    }),
    db.insert(withdrawalsTable).values({
      userId: req.user!.id,
      amount: String(amount),
      upiId,
      status: "pending",
    }),
  ]);

  res.redirect("/withdrawal");
});

export default router;
