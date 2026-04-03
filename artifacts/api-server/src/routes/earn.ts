import { Router } from "express";
import { db } from "@workspace/db";
import { linksTable, transactionsTable, usersTable, configTable } from "@workspace/db/schema";
import { eq, and } from "drizzle-orm";
import { baseStyles } from "../lib/layout";

const router = Router();
const DEFAULT_EARN_AMOUNT = 1.00;

router.get("/earn/:userId", async (req, res) => {
  const userId = parseInt(req.params.userId, 10);
  const randomCode = req.query.user as string;

  const [link] = await db.select().from(linksTable).where(and(
    eq(linksTable.userId, userId),
    eq(linksTable.randomCode, randomCode),
    eq(linksTable.status, "pending")
  ));

  if (!link) {
    return res.send(`<!DOCTYPE html>
<html lang="en"><head><title>Invalid link — EarnLinks</title>${baseStyles}</head>
<body>
<div class="success-wrap">
  <div class="success-card">
    <div style="width:72px;height:72px;background:var(--red-dim);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 24px;border:1px solid rgba(244,63,94,0.25);">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </div>
    <div style="font-size:20px;font-weight:800;color:var(--text);margin-bottom:8px;">Invalid or used link</div>
    <div style="font-size:13px;color:var(--text-muted);margin-bottom:32px;">This link has already been used or doesn't exist.</div>
    <a href="/login" class="btn btn-ghost" style="width:100%;">Go to homepage</a>
  </div>
</div>
</body></html>`);
  }

  const [earnConfig] = await db.select().from(configTable).where(eq(configTable.key, "earnAmount"));
  const amount = earnConfig ? parseFloat(earnConfig.value) : DEFAULT_EARN_AMOUNT;

  await db.update(linksTable).set({ status: "used", usedAt: new Date(), amountEarned: String(amount) }).where(eq(linksTable.id, link.id));

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId));
  if (user) {
    const newBalance = Number(user.balance) + amount;
    await db.update(usersTable).set({ balance: String(newBalance) }).where(eq(usersTable.id, userId));
    await db.insert(transactionsTable).values({
      userId, amount: String(amount), type: "credit",
      description: `Earned from ${link.shortUrl}`, linkId: link.id,
    });
  }

  res.send(`<!DOCTYPE html>
<html lang="en"><head><title>You earned — EarnLinks</title>${baseStyles}</head>
<body>
<div class="success-wrap">
  <div class="success-card">
    <div class="success-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color:var(--green)"><polyline points="20 6 9 17 4 12"/></svg>
    </div>
    <div style="font-size:13px;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.8px;">Amount credited</div>
    <div class="success-amount">₹${amount.toFixed(2)}</div>
    <div class="success-label" style="margin-bottom:32px;">Added to the account balance</div>
    <a href="/login" class="btn btn-ghost" style="width:100%;">Go to dashboard</a>
  </div>
</div>
</body></html>`);
});

export default router;
