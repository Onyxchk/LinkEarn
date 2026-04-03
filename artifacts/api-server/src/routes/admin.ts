import { Router } from "express";
import { authMiddleware, adminMiddleware, type AuthRequest } from "../middleware/auth";
import { db } from "@workspace/db";
import { usersTable, linksTable, transactionsTable, withdrawalsTable, configTable } from "@workspace/db/schema";
import { eq, sum, desc, count } from "drizzle-orm";
import { adminLayout } from "../lib/layout";

const router = Router();

router.get("/admin", authMiddleware, adminMiddleware, async (_req, res) => {
  const [[{ users }], [{ links }], [{ pending }], earningsResult] = await Promise.all([
    db.select({ users: count() }).from(usersTable).where(eq(usersTable.role, "user")),
    db.select({ links: count() }).from(linksTable),
    db.select({ pending: count() }).from(withdrawalsTable).where(eq(withdrawalsTable.status, "pending")),
    db.select({ total: sum(transactionsTable.amount) }).from(transactionsTable).where(eq(transactionsTable.type, "credit")),
  ]);
  const totalEarnings = Number(earningsResult[0]?.total || 0);

  const content = `
    <div class="stat-grid" style="max-width:800px;">
      <div class="stat-card">
        <div class="stat-label">Total users</div>
        <div class="stat-value accent">${users}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total links</div>
        <div class="stat-value">${links}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Platform earnings</div>
        <div class="stat-value green">₹${totalEarnings.toFixed(2)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Pending payouts</div>
        <div class="stat-value amber">${pending}</div>
      </div>
    </div>
    ${Number(pending) > 0 ? `<div style="background:var(--amber-dim);border:1px solid rgba(245,158,11,0.2);border-radius:var(--radius-sm);padding:14px 18px;font-size:13px;color:var(--amber);max-width:800px;">
      <strong>${pending}</strong> withdrawal request${Number(pending) > 1 ? 's' : ''} waiting for review.
      <a href="/admin/withdrawals" style="color:var(--amber);text-decoration:underline;margin-left:8px;">Review now →</a>
    </div>` : ''}
  `;

  res.send(adminLayout({ title: "Overview", subtitle: "Platform stats at a glance.", activePage: "overview", content }));
});

router.get("/admin/users", authMiddleware, adminMiddleware, async (_req, res) => {
  const users = await db.select().from(usersTable).where(eq(usersTable.role, "user")).orderBy(desc(usersTable.createdAt));

  const rows = users.length === 0
    ? `<tr><td colspan="5"><div class="empty"><div class="empty-icon">👤</div>No users registered yet.</div></td></tr>`
    : users.map(u => `
    <tr>
      <td><div style="font-weight:600;">${u.username}</div><div style="font-size:12px;color:var(--text-muted);">${u.email}</div></td>
      <td class="text-green fw-bold">₹${Number(u.balance).toFixed(2)}</td>
      <td class="mono text-muted">${u.upiId || '—'}</td>
      <td class="text-muted">${new Date(u.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
      <td>
        <form method="POST" action="/admin/users/${u.id}/balance" class="inline-form">
          <input type="number" name="amount" step="0.01" placeholder="Amount" required>
          <select name="action">
            <option value="add">+ Add</option>
            <option value="deduct">− Deduct</option>
          </select>
          <button type="submit" class="btn btn-ghost btn-sm">Update</button>
        </form>
      </td>
    </tr>`).join("");

  const content = `
    <div class="card">
      <div class="card-title">All users <span style="color:var(--text-muted);font-weight:400;font-size:13px;">(${users.length})</span></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>User</th><th>Balance</th><th>UPI ID</th><th>Joined</th><th>Adjust balance</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
  `;

  res.send(adminLayout({ title: "Users", subtitle: "Manage user accounts and balances.", activePage: "users", content }));
});

router.post("/admin/users/:id/balance", authMiddleware, adminMiddleware, async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const amount = parseFloat(req.body.amount as string);
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id));
  if (!user) return res.redirect("/admin/users");
  const newBalance = req.body.action === "add" ? Number(user.balance) + amount : Number(user.balance) - amount;
  await db.update(usersTable).set({ balance: String(Math.max(0, newBalance)) }).where(eq(usersTable.id, id));
  await db.insert(transactionsTable).values({ userId: id, amount: String(amount), type: req.body.action === "add" ? "credit" : "debit", description: "Admin adjustment" });
  res.redirect("/admin/users");
});

router.get("/admin/withdrawals", authMiddleware, adminMiddleware, async (_req, res) => {
  const withdrawals = await db.select({
    id: withdrawalsTable.id,
    amount: withdrawalsTable.amount,
    upiId: withdrawalsTable.upiId,
    status: withdrawalsTable.status,
    requestedAt: withdrawalsTable.requestedAt,
    username: usersTable.username,
    email: usersTable.email,
    userId: withdrawalsTable.userId,
  }).from(withdrawalsTable)
    .leftJoin(usersTable, eq(withdrawalsTable.userId, usersTable.id))
    .orderBy(desc(withdrawalsTable.requestedAt));

  const pending = withdrawals.filter(w => w.status === "pending");
  const others = withdrawals.filter(w => w.status !== "pending");

  function renderRows(items: typeof withdrawals) {
    if (items.length === 0) return `<tr><td colspan="5"><div class="empty"><div class="empty-icon">💸</div>None here.</div></td></tr>`;
    return items.map(w => `
    <tr>
      <td><div style="font-weight:600;">${w.username || '—'}</div><div style="font-size:12px;color:var(--text-muted);">${w.email || ''}</div></td>
      <td class="fw-bold text-green">₹${Number(w.amount).toFixed(2)}</td>
      <td class="mono text-muted">${w.upiId}</td>
      <td><span class="badge ${w.status === 'approved' ? 'badge-green' : w.status === 'rejected' ? 'badge-red' : 'badge-amber'}">${w.status}</span></td>
      <td>
        ${w.status === 'pending' ? `
        <div style="display:flex;gap:6px;">
          <a href="/admin/withdrawals/${w.id}/approve" class="btn btn-success btn-sm">Approve</a>
          <a href="/admin/withdrawals/${w.id}/reject" class="btn btn-danger btn-sm">Reject</a>
        </div>` : `<span style="color:var(--text-dim);font-size:13px;">${new Date(w.requestedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>`}
      </td>
    </tr>`).join("");
  }

  const content = `
    ${pending.length > 0 ? `
    <div class="card" style="margin-bottom:20px;">
      <div class="card-title" style="color:var(--amber);">Pending review <span style="background:var(--amber-dim);color:var(--amber);font-size:11px;padding:2px 8px;border-radius:100px;margin-left:6px;">${pending.length}</span></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>User</th><th>Amount</th><th>UPI ID</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>${renderRows(pending)}</tbody>
        </table>
      </div>
    </div>` : `<div style="background:var(--green-dim);border:1px solid rgba(34,197,94,0.2);border-radius:var(--radius-sm);padding:14px 18px;font-size:13px;color:var(--green);margin-bottom:20px;">All clear — no pending withdrawals.</div>`}

    <div class="card">
      <div class="card-title">All requests</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>User</th><th>Amount</th><th>UPI ID</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>${renderRows(withdrawals)}</tbody>
        </table>
      </div>
    </div>
  `;

  res.send(adminLayout({ title: "Withdrawals", subtitle: "Review and process payout requests.", activePage: "withdrawals", content }));
});

router.get("/admin/withdrawals/:id/:action", authMiddleware, adminMiddleware, async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const action = req.params.action as "approve" | "reject";
  const [withdrawal] = await db.select().from(withdrawalsTable).where(eq(withdrawalsTable.id, id));
  if (!withdrawal || withdrawal.status !== "pending") return res.redirect("/admin/withdrawals");
  if (action === "approve") {
    await db.update(withdrawalsTable).set({ status: "approved", processedAt: new Date() }).where(eq(withdrawalsTable.id, id));
  } else if (action === "reject") {
    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, withdrawal.userId));
    if (user) {
      const refundedBalance = Number(user.balance) + Number(withdrawal.amount);
      await Promise.all([
        db.update(usersTable).set({ balance: String(refundedBalance) }).where(eq(usersTable.id, user.id)),
        db.insert(transactionsTable).values({ userId: withdrawal.userId, amount: withdrawal.amount, type: "credit", description: `Withdrawal rejected — refund to balance` }),
        db.update(withdrawalsTable).set({ status: "rejected", processedAt: new Date() }).where(eq(withdrawalsTable.id, id)),
      ]);
    }
  }
  res.redirect("/admin/withdrawals");
});

router.get("/admin/settings", authMiddleware, adminMiddleware, async (_req, res) => {
  const [earnConfig] = await db.select().from(configTable).where(eq(configTable.key, "earnAmount"));
  const currentAmount = earnConfig ? parseFloat(earnConfig.value) : 1.00;

  const content = `
    <div class="card" style="max-width:400px;">
      <div class="card-title">Earn per click</div>
      <p style="font-size:13px;color:var(--text-muted);margin-bottom:20px;">Set how much each user earns when someone opens their unique link.</p>
      <form method="POST" action="/admin/settings">
        <div class="field">
          <label>Amount (₹)</label>
          <input type="number" step="0.01" min="0.01" name="earnAmount" value="${currentAmount}">
        </div>
        <button type="submit" class="btn btn-primary" style="width:auto;margin-top:4px;">Save settings</button>
      </form>
    </div>
  `;

  res.send(adminLayout({ title: "Settings", subtitle: "Configure platform behaviour.", activePage: "settings", content }));
});

router.post("/admin/settings", authMiddleware, adminMiddleware, async (req, res) => {
  const value = String(parseFloat(req.body.earnAmount as string));
  await db.insert(configTable).values({ key: "earnAmount", value }).onConflictDoUpdate({ target: configTable.key, set: { value } });
  res.redirect("/admin/settings");
});

export default router;
