import { Router, type IRouter } from "express";
import path from "path";
import authRouter from "./auth";
import dashboardRouter from "./dashboard";
import profileRouter from "./profile";
import withdrawalRouter from "./withdrawal";
import earnRouter from "./earn";
import adminRouter from "./admin";
import landingRouter from "./landing";
import { baseStyles } from "../lib/layout";

const router: IRouter = Router();

router.use(landingRouter);

router.get("/download-source", (_req, res) => {
  const zipPath = path.join(process.cwd(), "earnlinks-source.zip");
  res.download(zipPath, "earnlinks-source.zip", (err) => {
    if (err) {
      res.status(404).send("File not found. Please try again shortly.");
    }
  });
});

router.get("/get-code", (_req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en"><head><title>Download Source Code — EarnLinks</title>${baseStyles}</head>
<body>
<div class="auth-wrap">
  <div class="auth-card" style="text-align:center;">
    <div class="auth-logo">Earn<span>Links</span></div>
    <div class="auth-sub">Download the complete source code</div>
    <div style="background:var(--green-dim);border:1px solid rgba(34,197,94,0.2);border-radius:var(--radius-sm);padding:20px;margin:24px 0;">
      <div style="font-size:32px;margin-bottom:8px;">📦</div>
      <div style="font-size:14px;font-weight:600;color:var(--text);margin-bottom:4px;">earnlinks-source.zip</div>
      <div style="font-size:12px;color:var(--text-muted);">All routes, schema, layout system, middleware</div>
    </div>
    <a href="/download-source" class="btn btn-primary" style="display:flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      Download ZIP
    </a>
    <div class="auth-link" style="margin-top:16px;"><a href="/login">← Back to app</a></div>
  </div>
</div>
</body></html>`);
});

router.use(authRouter);
router.use(dashboardRouter);
router.use(profileRouter);
router.use(withdrawalRouter);
router.use(earnRouter);
router.use(adminRouter);

export default router;
