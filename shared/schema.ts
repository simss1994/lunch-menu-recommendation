import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const menuItems = pgTable("menu_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description"),
});

export const recommendationHistory = pgTable("recommendation_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  menuName: text("menu_name").notNull(),
  category: text("category").notNull(),
  recommendedAt: timestamp("recommended_at").defaultNow().notNull(),
});

export const insertMenuItemSchema = createInsertSchema(menuItems).omit({
  id: true,
});

export const insertRecommendationSchema = createInsertSchema(recommendationHistory).omit({
  id: true,
  recommendedAt: true,
});

export type MenuItem = typeof menuItems.$inferSelect;
export type InsertMenuItem = z.infer<typeof insertMenuItemSchema>;
export type RecommendationHistory = typeof recommendationHistory.$inferSelect;
export type InsertRecommendation = z.infer<typeof insertRecommendationSchema>;

export const categories = [
  "한식",
  "중식",
  "일식",
  "양식",
  "분식",
  "카페"
] as const;

export type Category = typeof categories[number];
