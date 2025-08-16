import {
  type User,
  type InsertUser,
  type Asset,
  type InsertAsset,
  type TaxonomyZone,
  type InsertTaxonomyZone,
  type TaxonomyConduit,
  type InsertTaxonomyConduit,
  type AssetZoneAssignment,
  type InsertAssetZoneAssignment,
  type ProcessStep,
  type InsertProcessStep,
  type Activity,
  type InsertActivity,
  users,
  assets,
  taxonomyZones,
  taxonomyConduits,
  assetZoneAssignments,
  processSteps,
  activities,
} from "@shared/schema";
import { db } from "./db";
import { eq, sql } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Session store
  sessionStore: session.Store;

  // Asset operations
  getAssets(): Promise<Asset[]>;
  getAsset(id: string): Promise<Asset | undefined>;
  getAssetByAssetNumber(assetNumber: string): Promise<Asset | undefined>;
  createAsset(asset: InsertAsset): Promise<Asset>;
  updateAsset(id: string, asset: Partial<InsertAsset>): Promise<Asset | undefined>;
  deleteAsset(id: string): Promise<boolean>;

  // Taxonomy Zone operations
  getTaxonomyZones(): Promise<TaxonomyZone[]>;
  getTaxonomyZone(id: string): Promise<TaxonomyZone | undefined>;
  createTaxonomyZone(zone: InsertTaxonomyZone): Promise<TaxonomyZone>;
  updateTaxonomyZone(id: string, zone: Partial<InsertTaxonomyZone>): Promise<TaxonomyZone | undefined>;
  deleteTaxonomyZone(id: string): Promise<boolean>;

  // Taxonomy Conduit operations
  getTaxonomyConduits(): Promise<TaxonomyConduit[]>;
  getTaxonomyConduit(id: string): Promise<TaxonomyConduit | undefined>;
  createTaxonomyConduit(conduit: InsertTaxonomyConduit): Promise<TaxonomyConduit>;
  updateTaxonomyConduit(id: string, conduit: Partial<InsertTaxonomyConduit>): Promise<TaxonomyConduit | undefined>;
  deleteTaxonomyConduit(id: string): Promise<boolean>;

  // Asset Zone Assignment operations
  getAssetZoneAssignments(): Promise<AssetZoneAssignment[]>;
  getAssetZoneAssignmentsByAsset(assetId: string): Promise<AssetZoneAssignment[]>;
  getAssetZoneAssignmentsByZone(zoneId: string): Promise<AssetZoneAssignment[]>;
  createAssetZoneAssignment(assignment: InsertAssetZoneAssignment): Promise<AssetZoneAssignment>;
  deleteAssetZoneAssignment(id: string): Promise<boolean>;

  // Process Step operations
  getProcessSteps(): Promise<ProcessStep[]>;
  getProcessStep(id: string): Promise<ProcessStep | undefined>;
  createProcessStep(step: InsertProcessStep): Promise<ProcessStep>;
  updateProcessStep(id: string, step: Partial<InsertProcessStep>): Promise<ProcessStep | undefined>;

  // Activity operations
  getActivities(): Promise<Activity[]>;
  createActivity(activity: InsertActivity): Promise<Activity>;

  // Statistics
  getAssetStats(): Promise<{
    total: number;
    critical: number;
    medium: number;
    low: number;
    complianceRate: number;
    pendingReviews: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new PostgresSessionStore({ 
      pool, 
      createTableIfMissing: true 
    });
  }

  // User operations
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }
  async initializeDefaultData() {
    // Check if process steps already exist
    const existingSteps = await this.getProcessSteps();
    if (existingSteps.length > 0) {
      return; // Already initialized
    }

    // Initialize default process steps
    const defaultSteps: InsertProcessStep[] = [
      {
        stepNumber: "1",
        name: "Define Scope",
        description: "Define governance over asset management and assign roles",
        status: "completed",
        completedAt: new Date(Date.now() - 86400000 * 7), // 7 days ago
      },
      {
        stepNumber: "2",
        name: "Identify Assets",
        description: "Conduct physical inspection and logical survey",
        status: "completed",
        completedAt: new Date(Date.now() - 86400000 * 5), // 5 days ago
      },
      {
        stepNumber: "3",
        name: "Create Taxonomy",
        description: "Categorize assets and create organizational structure",
        status: "in_progress",
      },
      {
        stepNumber: "4",
        name: "Manage Data",
        description: "Establish data management processes and procedures",
        status: "pending",
      },
      {
        stepNumber: "5",
        name: "Asset Lifecycle",
        description: "Implement asset lifecycle management processes",
        status: "pending",
      },
      {
        stepNumber: "6",
        name: "Maintenance",
        description: "Maintain and continuously improve the inventory",
        status: "pending",
      },
    ];

    for (const step of defaultSteps) {
      await this.createProcessStep(step);
    }
  }

  // Asset operations
  async getAssets(): Promise<Asset[]> {
    const allAssets = await db.select().from(assets);
    return allAssets.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }

  async getAsset(id: string): Promise<Asset | undefined> {
    const [asset] = await db.select().from(assets).where(eq(assets.id, id));
    return asset || undefined;
  }

  async getAssetByAssetNumber(assetNumber: string): Promise<Asset | undefined> {
    const [asset] = await db.select().from(assets).where(eq(assets.assetNumber, assetNumber));
    return asset || undefined;
  }

  async createAsset(insertAsset: InsertAsset): Promise<Asset> {
    const [asset] = await db
      .insert(assets)
      .values({
        ...insertAsset,
        protocols: insertAsset.protocols || []
      })
      .returning();

    // Create activity log
    await this.createActivity({
      type: "asset_added",
      description: `New asset ${asset.assetNumber} added to inventory`,
      entityId: asset.id,
      entityType: "asset",
    });

    return asset;
  }

  async updateAsset(id: string, updateData: Partial<InsertAsset>): Promise<Asset | undefined> {
    const [updated] = await db
      .update(assets)
      .set({
        ...updateData,
        protocols: updateData.protocols || undefined,
        updatedAt: new Date()
      })
      .where(eq(assets.id, id))
      .returning();

    if (updated) {
      // Create activity log
      await this.createActivity({
        type: "asset_updated",
        description: `Asset ${updated.assetNumber} was updated`,
        entityId: id,
        entityType: "asset",
      });
    }

    return updated || undefined;
  }

  async deleteAsset(id: string): Promise<boolean> {
    const result = await db.delete(assets).where(eq(assets.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Taxonomy Zone operations
  async getTaxonomyZones(): Promise<TaxonomyZone[]> {
    return await db.select().from(taxonomyZones);
  }

  async getTaxonomyZone(id: string): Promise<TaxonomyZone | undefined> {
    const [zone] = await db.select().from(taxonomyZones).where(eq(taxonomyZones.id, id));
    return zone || undefined;
  }

  async createTaxonomyZone(insertZone: InsertTaxonomyZone): Promise<TaxonomyZone> {
    const [zone] = await db
      .insert(taxonomyZones)
      .values(insertZone)
      .returning();

    // Create activity log
    await this.createActivity({
      type: "taxonomy_created",
      description: `New zone "${zone.name}" created`,
      entityId: zone.id,
      entityType: "zone",
    });

    return zone;
  }

  async updateTaxonomyZone(id: string, updateData: Partial<InsertTaxonomyZone>): Promise<TaxonomyZone | undefined> {
    const [updated] = await db
      .update(taxonomyZones)
      .set(updateData)
      .where(eq(taxonomyZones.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteTaxonomyZone(id: string): Promise<boolean> {
    const result = await db.delete(taxonomyZones).where(eq(taxonomyZones.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Taxonomy Conduit operations
  async getTaxonomyConduits(): Promise<TaxonomyConduit[]> {
    return await db.select().from(taxonomyConduits);
  }

  async getTaxonomyConduit(id: string): Promise<TaxonomyConduit | undefined> {
    const [conduit] = await db.select().from(taxonomyConduits).where(eq(taxonomyConduits.id, id));
    return conduit || undefined;
  }

  async createTaxonomyConduit(insertConduit: InsertTaxonomyConduit): Promise<TaxonomyConduit> {
    const [conduit] = await db
      .insert(taxonomyConduits)
      .values({
        ...insertConduit,
        protocols: insertConduit.protocols || []
      })
      .returning();
    return conduit;
  }

  async updateTaxonomyConduit(id: string, updateData: Partial<InsertTaxonomyConduit>): Promise<TaxonomyConduit | undefined> {
    const [updated] = await db
      .update(taxonomyConduits)
      .set({
        ...updateData,
        protocols: updateData.protocols || undefined
      })
      .where(eq(taxonomyConduits.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteTaxonomyConduit(id: string): Promise<boolean> {
    const result = await db.delete(taxonomyConduits).where(eq(taxonomyConduits.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Asset Zone Assignment operations
  async getAssetZoneAssignments(): Promise<AssetZoneAssignment[]> {
    return await db.select().from(assetZoneAssignments);
  }

  async getAssetZoneAssignmentsByAsset(assetId: string): Promise<AssetZoneAssignment[]> {
    return await db.select().from(assetZoneAssignments).where(eq(assetZoneAssignments.assetId, assetId));
  }

  async getAssetZoneAssignmentsByZone(zoneId: string): Promise<AssetZoneAssignment[]> {
    return await db.select().from(assetZoneAssignments).where(eq(assetZoneAssignments.zoneId, zoneId));
  }

  async createAssetZoneAssignment(insertAssignment: InsertAssetZoneAssignment): Promise<AssetZoneAssignment> {
    const [assignment] = await db
      .insert(assetZoneAssignments)
      .values(insertAssignment)
      .returning();
    return assignment;
  }

  async deleteAssetZoneAssignment(id: string): Promise<boolean> {
    const result = await db.delete(assetZoneAssignments).where(eq(assetZoneAssignments.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Process Step operations
  async getProcessSteps(): Promise<ProcessStep[]> {
    const steps = await db.select().from(processSteps);
    return steps.sort((a, b) => parseInt(a.stepNumber) - parseInt(b.stepNumber));
  }

  async getProcessStep(id: string): Promise<ProcessStep | undefined> {
    const [step] = await db.select().from(processSteps).where(eq(processSteps.id, id));
    return step || undefined;
  }

  async createProcessStep(insertStep: InsertProcessStep): Promise<ProcessStep> {
    const [step] = await db
      .insert(processSteps)
      .values(insertStep)
      .returning();
    return step;
  }

  async updateProcessStep(id: string, updateData: Partial<InsertProcessStep>): Promise<ProcessStep | undefined> {
    const [updated] = await db
      .update(processSteps)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(processSteps.id, id))
      .returning();
    return updated || undefined;
  }

  // Activity operations
  async getActivities(): Promise<Activity[]> {
    const allActivities = await db.select().from(activities);
    return allActivities
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 20); // Return last 20 activities
  }

  async createActivity(insertActivity: InsertActivity): Promise<Activity> {
    const [activity] = await db
      .insert(activities)
      .values(insertActivity)
      .returning();
    return activity;
  }

  // Statistics
  async getAssetStats(): Promise<{
    total: number;
    critical: number;
    medium: number;
    low: number;
    complianceRate: number;
    pendingReviews: number;
  }> {
    const allAssets = await this.getAssets();
    const total = allAssets.length;
    const critical = allAssets.filter(a => a.criticality === "critical").length;
    const medium = allAssets.filter(a => a.criticality === "medium").length;
    const low = allAssets.filter(a => a.criticality === "low").length;
    const pendingReviews = allAssets.filter(a => a.status === "maintenance" || !a.logging).length;
    
    // Calculate compliance rate based on completeness of data
    const compliantAssets = allAssets.filter(asset => 
      asset.assetNumber && 
      asset.hostname && 
      asset.ipAddress && 
      asset.manufacturer && 
      asset.model && 
      asset.assetRole && 
      asset.criticality && 
      asset.physicalLocation &&
      asset.protocols &&
      asset.protocols.length > 0
    ).length;
    
    const complianceRate = total > 0 ? Math.round((compliantAssets / total) * 100) : 0;

    return {
      total,
      critical,
      medium,
      low,
      complianceRate,
      pendingReviews,
    };
  }
}

export const storage = new DatabaseStorage();

// Initialize default data when the module loads
storage.initializeDefaultData().catch(console.error);
