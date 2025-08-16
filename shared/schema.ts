import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, timestamp, json, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 255 }).unique().notNull(),
  password: text("password").notNull(),
  email: varchar("email", { length: 255 }),
  role: text("role").notNull().default("user"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const assets = pgTable("assets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  assetNumber: text("asset_number").notNull().unique(),
  hostname: text("hostname").notNull(),
  ipAddress: text("ip_address").notNull(),
  macAddress: text("mac_address"),
  manufacturer: text("manufacturer").notNull(),
  model: text("model").notNull(),
  assetRole: text("asset_role").notNull(),
  criticality: text("criticality").notNull(),
  operatingSystem: text("operating_system"),
  physicalLocation: text("physical_location").notNull(),
  protocols: json("protocols").$type<string[]>().default([]),
  ports: text("ports"),
  userAccounts: text("user_accounts"),
  logging: text("logging"),
  status: text("status").notNull().default("active"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const taxonomyZones = pgTable("taxonomy_zones", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  securityRequirements: text("security_requirements"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const taxonomyConduits = pgTable("taxonomy_conduits", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  sourceZoneId: varchar("source_zone_id").references(() => taxonomyZones.id),
  targetZoneId: varchar("target_zone_id").references(() => taxonomyZones.id),
  securityRequirements: text("security_requirements"),
  protocols: json("protocols").$type<string[]>().default([]),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const assetZoneAssignments = pgTable("asset_zone_assignments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  assetId: varchar("asset_id").references(() => assets.id).notNull(),
  zoneId: varchar("zone_id").references(() => taxonomyZones.id).notNull(),
  assignedAt: timestamp("assigned_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const processSteps = pgTable("process_steps", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  stepNumber: text("step_number").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  status: text("status").notNull().default("pending"), // pending, in_progress, completed
  completedAt: timestamp("completed_at"),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const activities = pgTable("activities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // asset_added, asset_updated, taxonomy_created, etc.
  description: text("description").notNull(),
  entityId: varchar("entity_id"), // ID of the affected entity
  entityType: text("entity_type"), // asset, zone, conduit, etc.
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAssetSchema = createInsertSchema(assets).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTaxonomyZoneSchema = createInsertSchema(taxonomyZones).omit({
  id: true,
  createdAt: true,
});

export const insertTaxonomyConduitSchema = createInsertSchema(taxonomyConduits).omit({
  id: true,
  createdAt: true,
});

export const insertAssetZoneAssignmentSchema = createInsertSchema(assetZoneAssignments).omit({
  id: true,
  assignedAt: true,
});

export const insertProcessStepSchema = createInsertSchema(processSteps).omit({
  id: true,
  updatedAt: true,
});

export const insertActivitySchema = createInsertSchema(activities).omit({
  id: true,
  createdAt: true,
});

// Safe user response schema (excludes password)
export const safeUserSchema = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string().nullable().optional(),
  role: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Types
export type User = typeof users.$inferSelect;
export type SafeUser = z.infer<typeof safeUserSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Asset = typeof assets.$inferSelect;
export type InsertAsset = z.infer<typeof insertAssetSchema>;

export type TaxonomyZone = typeof taxonomyZones.$inferSelect;
export type InsertTaxonomyZone = z.infer<typeof insertTaxonomyZoneSchema>;

export type TaxonomyConduit = typeof taxonomyConduits.$inferSelect;
export type InsertTaxonomyConduit = z.infer<typeof insertTaxonomyConduitSchema>;

export type AssetZoneAssignment = typeof assetZoneAssignments.$inferSelect;
export type InsertAssetZoneAssignment = z.infer<typeof insertAssetZoneAssignmentSchema>;

export type ProcessStep = typeof processSteps.$inferSelect;
export type InsertProcessStep = z.infer<typeof insertProcessStepSchema>;

export type Activity = typeof activities.$inferSelect;
export type InsertActivity = z.infer<typeof insertActivitySchema>;
