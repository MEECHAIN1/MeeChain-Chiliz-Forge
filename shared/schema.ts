
import { pgTable, text, serial, integer, boolean, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull(),
  walletAddress: text("wallet_address"),
  points: integer("points").default(0),
});

export const nfts = pgTable("nfts", {
  id: serial("id").primaryKey(),
  ownerId: integer("owner_id").references(() => users.id),
  name: text("name").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  attributes: jsonb("attributes").$type<Record<string, string>>(),
  tokenId: text("token_id"),
  txHash: text("tx_hash"),
  isMinted: boolean("is_minted").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const rituals = pgTable("rituals", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(), // 'vote', 'mint', 'action'
  rewardPoints: integer("reward_points").default(10),
  isActive: boolean("is_active").default(true),
});

export const userRituals = pgTable("user_rituals", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  ritualId: integer("ritual_id").references(() => rituals.id),
  status: text("status").notNull(), // 'completed', 'pending'
  completedAt: timestamp("completed_at").defaultNow(),
});

// Schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true, points: true });
export const insertNftSchema = createInsertSchema(nfts).omit({ id: true, createdAt: true, isMinted: true, txHash: true, tokenId: true });
export const insertRitualSchema = createInsertSchema(rituals).omit({ id: true });
export const insertUserRitualSchema = createInsertSchema(userRituals).omit({ id: true, completedAt: true });

// Types
export type User = typeof users.$inferSelect;
export type Nft = typeof nfts.$inferSelect;
export type Ritual = typeof rituals.$inferSelect;
export type UserRitual = typeof userRituals.$inferSelect;
