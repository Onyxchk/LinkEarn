import { Router } from "express";
import { authMiddleware, type AuthRequest } from "../middleware/auth";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { sidebarLayout } from "../lib/layout";

const router = Router();

router.get("/profile", authMiddleware, (req: AuthRequest, res) => {
  const content = `
    <div class="card" style="max-width:480px;">
      <div class="card-title">Account details</div>
      <form method="POST" action="/profile">
        <div class="field">
          <label>Username</label>
          <input type="text" value="${req.user!.username}" disabled style="cursor:not-allowed;opacity:0.5;">
        </div>
        <div class="field">
          <label>Email address</label>
          <input type="email" value="${req.user!.email}" disabled style="cursor:not-allowed;opacity:0.5;">
        </div>
        <div style="height:1px;background:var(--border);margin:24px 0;"></div>
        <div class="card-title">Payment details</div>
        <div class="field">
          <label>UPI ID</label>
          <input type="text" name="upiId" value="${req.user!.upiId || ""}" placeholder="yourname@upi" autocomplete="off">
        </div>
        <p style="font-size:12px;color:var(--text-muted);margin-top:-8px;margin-bottom:20px;">Used for withdrawal payments via GPay, PhonePe, or Paytm.</p>
        <button type="submit" class="btn btn-primary" style="width:auto;">Save changes</button>
      </form>
    </div>
  `;

  res.send(sidebarLayout({
    title: "Profile",
    subtitle: "Manage your account and payment settings.",
    balance: Number(req.user!.balance).toFixed(2),
    username: req.user!.username,
    activePage: "profile",
    content,
  }));
});

router.post("/profile", authMiddleware, async (req: AuthRequest, res) => {
  await db.update(usersTable)
    .set({ upiId: req.body.upiId as string })
    .where(eq(usersTable.id, req.user!.id));
  res.redirect("/profile");
});

export default router;
