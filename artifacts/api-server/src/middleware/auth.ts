import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const JWT_SECRET = process.env.JWT_SECRET || "super_secret_jwt_key_change_me";

export interface AuthRequest extends Request {
  user?: typeof usersTable.$inferSelect;
}

export const authMiddleware = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies?.token;
    if (!token) return res.redirect("/login");
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: number };
    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, decoded.userId));
    if (!user) return res.redirect("/login");
    req.user = user;
    next();
  } catch {
    res.redirect("/login");
  }
};

export const adminMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role === "admin") return next();
  res.status(403).send("Admin access only");
};
