import {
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
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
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

export class MemStorage implements IStorage {
  private assets: Map<string, Asset>;
  private taxonomyZones: Map<string, TaxonomyZone>;
  private taxonomyConduits: Map<string, TaxonomyConduit>;
  private assetZoneAssignments: Map<string, AssetZoneAssignment>;
  private processSteps: Map<string, ProcessStep>;
  private activities: Map<string, Activity>;

  constructor() {
    this.assets = new Map();
    this.taxonomyZones = new Map();
    this.taxonomyConduits = new Map();
    this.assetZoneAssignments = new Map();
    this.processSteps = new Map();
    this.activities = new Map();
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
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

    defaultSteps.forEach(async (step) => {
      await this.createProcessStep(step);
    });
  }

  // Asset operations
  async getAssets(): Promise<Asset[]> {
    return Array.from(this.assets.values()).sort((a, b) => 
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }

  async getAsset(id: string): Promise<Asset | undefined> {
    return this.assets.get(id);
  }

  async getAssetByAssetNumber(assetNumber: string): Promise<Asset | undefined> {
    return Array.from(this.assets.values()).find(asset => asset.assetNumber === assetNumber);
  }

  async createAsset(insertAsset: InsertAsset): Promise<Asset> {
    const id = randomUUID();
    const now = new Date();
    const asset: Asset = {
      ...insertAsset,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.assets.set(id, asset);

    // Create activity log
    await this.createActivity({
      type: "asset_added",
      description: `New asset ${asset.assetNumber} added to inventory`,
      entityId: id,
      entityType: "asset",
    });

    return asset;
  }

  async updateAsset(id: string, updateData: Partial<InsertAsset>): Promise<Asset | undefined> {
    const existing = this.assets.get(id);
    if (!existing) return undefined;

    const updated: Asset = {
      ...existing,
      ...updateData,
      updatedAt: new Date(),
    };
    this.assets.set(id, updated);

    // Create activity log
    await this.createActivity({
      type: "asset_updated",
      description: `Asset ${updated.assetNumber} was updated`,
      entityId: id,
      entityType: "asset",
    });

    return updated;
  }

  async deleteAsset(id: string): Promise<boolean> {
    return this.assets.delete(id);
  }

  // Taxonomy Zone operations
  async getTaxonomyZones(): Promise<TaxonomyZone[]> {
    return Array.from(this.taxonomyZones.values());
  }

  async getTaxonomyZone(id: string): Promise<TaxonomyZone | undefined> {
    return this.taxonomyZones.get(id);
  }

  async createTaxonomyZone(insertZone: InsertTaxonomyZone): Promise<TaxonomyZone> {
    const id = randomUUID();
    const zone: TaxonomyZone = {
      ...insertZone,
      id,
      createdAt: new Date(),
    };
    this.taxonomyZones.set(id, zone);

    // Create activity log
    await this.createActivity({
      type: "taxonomy_created",
      description: `New zone "${zone.name}" created`,
      entityId: id,
      entityType: "zone",
    });

    return zone;
  }

  async updateTaxonomyZone(id: string, updateData: Partial<InsertTaxonomyZone>): Promise<TaxonomyZone | undefined> {
    const existing = this.taxonomyZones.get(id);
    if (!existing) return undefined;

    const updated: TaxonomyZone = {
      ...existing,
      ...updateData,
    };
    this.taxonomyZones.set(id, updated);
    return updated;
  }

  async deleteTaxonomyZone(id: string): Promise<boolean> {
    return this.taxonomyZones.delete(id);
  }

  // Taxonomy Conduit operations
  async getTaxonomyConduits(): Promise<TaxonomyConduit[]> {
    return Array.from(this.taxonomyConduits.values());
  }

  async getTaxonomyConduit(id: string): Promise<TaxonomyConduit | undefined> {
    return this.taxonomyConduits.get(id);
  }

  async createTaxonomyConduit(insertConduit: InsertTaxonomyConduit): Promise<TaxonomyConduit> {
    const id = randomUUID();
    const conduit: TaxonomyConduit = {
      ...insertConduit,
      id,
      createdAt: new Date(),
    };
    this.taxonomyConduits.set(id, conduit);
    return conduit;
  }

  async updateTaxonomyConduit(id: string, updateData: Partial<InsertTaxonomyConduit>): Promise<TaxonomyConduit | undefined> {
    const existing = this.taxonomyConduits.get(id);
    if (!existing) return undefined;

    const updated: TaxonomyConduit = {
      ...existing,
      ...updateData,
    };
    this.taxonomyConduits.set(id, updated);
    return updated;
  }

  async deleteTaxonomyConduit(id: string): Promise<boolean> {
    return this.taxonomyConduits.delete(id);
  }

  // Asset Zone Assignment operations
  async getAssetZoneAssignments(): Promise<AssetZoneAssignment[]> {
    return Array.from(this.assetZoneAssignments.values());
  }

  async getAssetZoneAssignmentsByAsset(assetId: string): Promise<AssetZoneAssignment[]> {
    return Array.from(this.assetZoneAssignments.values()).filter(
      assignment => assignment.assetId === assetId
    );
  }

  async getAssetZoneAssignmentsByZone(zoneId: string): Promise<AssetZoneAssignment[]> {
    return Array.from(this.assetZoneAssignments.values()).filter(
      assignment => assignment.zoneId === zoneId
    );
  }

  async createAssetZoneAssignment(insertAssignment: InsertAssetZoneAssignment): Promise<AssetZoneAssignment> {
    const id = randomUUID();
    const assignment: AssetZoneAssignment = {
      ...insertAssignment,
      id,
      assignedAt: new Date(),
    };
    this.assetZoneAssignments.set(id, assignment);
    return assignment;
  }

  async deleteAssetZoneAssignment(id: string): Promise<boolean> {
    return this.assetZoneAssignments.delete(id);
  }

  // Process Step operations
  async getProcessSteps(): Promise<ProcessStep[]> {
    return Array.from(this.processSteps.values()).sort((a, b) => 
      parseInt(a.stepNumber) - parseInt(b.stepNumber)
    );
  }

  async getProcessStep(id: string): Promise<ProcessStep | undefined> {
    return this.processSteps.get(id);
  }

  async createProcessStep(insertStep: InsertProcessStep): Promise<ProcessStep> {
    const id = randomUUID();
    const step: ProcessStep = {
      ...insertStep,
      id,
      updatedAt: new Date(),
    };
    this.processSteps.set(id, step);
    return step;
  }

  async updateProcessStep(id: string, updateData: Partial<InsertProcessStep>): Promise<ProcessStep | undefined> {
    const existing = this.processSteps.get(id);
    if (!existing) return undefined;

    const updated: ProcessStep = {
      ...existing,
      ...updateData,
      updatedAt: new Date(),
    };
    this.processSteps.set(id, updated);
    return updated;
  }

  // Activity operations
  async getActivities(): Promise<Activity[]> {
    return Array.from(this.activities.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ).slice(0, 20); // Return last 20 activities
  }

  async createActivity(insertActivity: InsertActivity): Promise<Activity> {
    const id = randomUUID();
    const activity: Activity = {
      ...insertActivity,
      id,
      createdAt: new Date(),
    };
    this.activities.set(id, activity);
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
    const assets = Array.from(this.assets.values());
    const total = assets.length;
    const critical = assets.filter(a => a.criticality === "critical").length;
    const medium = assets.filter(a => a.criticality === "medium").length;
    const low = assets.filter(a => a.criticality === "low").length;
    const pendingReviews = assets.filter(a => a.status === "maintenance" || !a.logging).length;
    
    // Calculate compliance rate based on completeness of data
    const compliantAssets = assets.filter(asset => 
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

export const storage = new MemStorage();
