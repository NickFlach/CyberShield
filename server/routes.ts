import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAssetSchema, insertTaxonomyZoneSchema, insertTaxonomyConduitSchema, insertAssetZoneAssignmentSchema, insertProcessStepSchema } from "@shared/schema";
import { setupAuth } from "./auth";
import { z } from "zod";

// Auth middleware
function requireAuth(req: any, res: any, next: any) {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ message: "Authentication required" });
  }
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication
  setupAuth(app);
  
  // Asset routes
  app.get("/api/assets", async (req, res) => {
    try {
      const assets = await storage.getAssets();
      res.json(assets);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch assets" });
    }
  });

  app.get("/api/assets/:id", async (req, res) => {
    try {
      const asset = await storage.getAsset(req.params.id);
      if (!asset) {
        return res.status(404).json({ message: "Asset not found" });
      }
      res.json(asset);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch asset" });
    }
  });

  app.post("/api/assets", async (req, res) => {
    try {
      const validatedData = insertAssetSchema.parse(req.body);
      
      // Check if asset number already exists
      const existing = await storage.getAssetByAssetNumber(validatedData.assetNumber);
      if (existing) {
        return res.status(400).json({ message: "Asset number already exists" });
      }

      const asset = await storage.createAsset(validatedData);
      res.status(201).json(asset);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create asset" });
    }
  });

  app.patch("/api/assets/:id", async (req, res) => {
    try {
      const validatedData = insertAssetSchema.partial().parse(req.body);
      const asset = await storage.updateAsset(req.params.id, validatedData);
      if (!asset) {
        return res.status(404).json({ message: "Asset not found" });
      }
      res.json(asset);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to update asset" });
    }
  });

  app.delete("/api/assets/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteAsset(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Asset not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete asset" });
    }
  });

  // Taxonomy Zone routes
  app.get("/api/taxonomy/zones", async (req, res) => {
    try {
      const zones = await storage.getTaxonomyZones();
      res.json(zones);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch taxonomy zones" });
    }
  });

  app.post("/api/taxonomy/zones", async (req, res) => {
    try {
      const validatedData = insertTaxonomyZoneSchema.parse(req.body);
      const zone = await storage.createTaxonomyZone(validatedData);
      res.status(201).json(zone);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create taxonomy zone" });
    }
  });

  app.patch("/api/taxonomy/zones/:id", async (req, res) => {
    try {
      const validatedData = insertTaxonomyZoneSchema.partial().parse(req.body);
      const zone = await storage.updateTaxonomyZone(req.params.id, validatedData);
      if (!zone) {
        return res.status(404).json({ message: "Taxonomy zone not found" });
      }
      res.json(zone);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to update taxonomy zone" });
    }
  });

  app.delete("/api/taxonomy/zones/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteTaxonomyZone(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Taxonomy zone not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete taxonomy zone" });
    }
  });

  // Taxonomy Conduit routes
  app.get("/api/taxonomy/conduits", async (req, res) => {
    try {
      const conduits = await storage.getTaxonomyConduits();
      res.json(conduits);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch taxonomy conduits" });
    }
  });

  app.post("/api/taxonomy/conduits", async (req, res) => {
    try {
      const validatedData = insertTaxonomyConduitSchema.parse(req.body);
      const conduit = await storage.createTaxonomyConduit(validatedData);
      res.status(201).json(conduit);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create taxonomy conduit" });
    }
  });

  app.patch("/api/taxonomy/conduits/:id", async (req, res) => {
    try {
      const validatedData = insertTaxonomyConduitSchema.partial().parse(req.body);
      const conduit = await storage.updateTaxonomyConduit(req.params.id, validatedData);
      if (!conduit) {
        return res.status(404).json({ message: "Taxonomy conduit not found" });
      }
      res.json(conduit);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to update taxonomy conduit" });
    }
  });

  // Asset Zone Assignment routes
  app.get("/api/assets/:id/zones", async (req, res) => {
    try {
      const assignments = await storage.getAssetZoneAssignmentsByAsset(req.params.id);
      res.json(assignments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch asset zone assignments" });
    }
  });

  app.post("/api/asset-zone-assignments", async (req, res) => {
    try {
      const validatedData = insertAssetZoneAssignmentSchema.parse(req.body);
      const assignment = await storage.createAssetZoneAssignment(validatedData);
      res.status(201).json(assignment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create asset zone assignment" });
    }
  });

  // Process Step routes
  app.get("/api/process-steps", async (req, res) => {
    try {
      const steps = await storage.getProcessSteps();
      res.json(steps);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch process steps" });
    }
  });

  app.patch("/api/process-steps/:id", async (req, res) => {
    try {
      const validatedData = insertProcessStepSchema.partial().parse(req.body);
      const step = await storage.updateProcessStep(req.params.id, validatedData);
      if (!step) {
        return res.status(404).json({ message: "Process step not found" });
      }
      res.json(step);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to update process step" });
    }
  });

  // Activity routes
  app.get("/api/activities", async (req, res) => {
    try {
      const activities = await storage.getActivities();
      res.json(activities);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch activities" });
    }
  });

  // Stats routes
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getAssetStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch statistics" });
    }
  });

  // Export routes
  app.get("/api/export/assets/csv", async (req, res) => {
    try {
      const assets = await storage.getAssets();
      
      // Generate CSV content
      const headers = [
        "Asset Number", "Hostname", "IP Address", "MAC Address", "Manufacturer", 
        "Model", "Asset Role", "Criticality", "Operating System", "Physical Location",
        "Protocols", "Ports", "User Accounts", "Logging", "Status", "Created At", "Updated At"
      ];
      
      const csvRows = [
        headers.join(","),
        ...assets.map(asset => [
          asset.assetNumber,
          asset.hostname,
          asset.ipAddress,
          asset.macAddress || "",
          asset.manufacturer,
          asset.model,
          asset.assetRole,
          asset.criticality,
          asset.operatingSystem || "",
          asset.physicalLocation,
          (asset.protocols || []).join(";"),
          asset.ports || "",
          asset.userAccounts || "",
          asset.logging || "",
          asset.status,
          asset.createdAt.toISOString(),
          asset.updatedAt.toISOString()
        ].map(field => `"${field}"`).join(","))
      ];

      const csvContent = csvRows.join("\n");
      
      res.setHeader("Content-Type", "text/csv");
      res.setHeader("Content-Disposition", `attachment; filename="ot-asset-inventory-${new Date().toISOString().split('T')[0]}.csv"`);
      res.send(csvContent);
    } catch (error) {
      res.status(500).json({ message: "Failed to export assets" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
