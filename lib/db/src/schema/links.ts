import { pgTable, text, serial, numeric, pgEnum, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const linkStatusEnum = pgEnum("link_status", ["pending", "used"]);

export const linksTable = pgTable("links", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  randomCode: text("random_code").notNull().unique(),
  earnUrl: text("earn_url").notNull(),
  shortUrl: text("short_url").notNull(),
  status: linkStatusEnum("status").notNull().default("pending"),
  amountEarned: numeric("amount_earned", { precision: 10, scale: 2 }).notNull().default("0"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  usedAt: timestamp("used_at"),
});

export const insertLinkSchema = createInsertSchema(linksTable).omit({ id: true, createdAt: true });
export type InsertLink = z.infer<typeof insertLinkSchema>;
export type Link = typeof linksTable.$inferSelect;
