import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { goldSchema, animalSchema, cropsSchema, kccSchema, userSchema, insertGoldSchema, insertAnimalSchema, insertCropsSchema, insertKCCSchema, insertUserSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint
  app.get("/api/health", async (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Dashboard stats endpoint
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  // Gold endpoints
  app.get("/api/gold", async (req, res) => {
    try {
      const { search } = req.query;
      let results;
      
      if (search) {
        results = await storage.searchGold(search as string);
      } else {
        results = await storage.getAllGold();
      }
      
      res.json(results);
    } catch (error) {
      console.error("Error fetching gold data:", error);
      res.status(500).json({ error: "Failed to fetch gold data" });
    }
  });

  app.get("/api/gold/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid ID format" });
      }
      
      const gold = await storage.getGold(id);
      if (!gold) {
        return res.status(404).json({ error: "Gold record not found" });
      }
      
      res.json(gold);
    } catch (error) {
      console.error("Error fetching gold record:", error);
      res.status(500).json({ error: "Failed to fetch gold record" });
    }
  });

  app.post("/api/gold", async (req, res) => {
    try {
      const validatedData = insertGoldSchema.parse(req.body);
      const gold = await storage.createGold(validatedData);
      res.status(201).json(gold);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      console.error("Error creating gold record:", error);
      res.status(500).json({ error: "Failed to create gold record" });
    }
  });

  app.put("/api/gold/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid ID format" });
      }
      
      const validatedData = goldSchema.partial().parse(req.body);
      const gold = await storage.updateGold(id, validatedData);
      
      if (!gold) {
        return res.status(404).json({ error: "Gold record not found" });
      }
      
      res.json(gold);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      console.error("Error updating gold record:", error);
      res.status(500).json({ error: "Failed to update gold record" });
    }
  });

  app.delete("/api/gold/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid ID format" });
      }
      
      const deleted = await storage.deleteGold(id);
      if (!deleted) {
        return res.status(404).json({ error: "Gold record not found" });
      }
      
      res.json({ message: "Gold record deleted successfully" });
    } catch (error) {
      console.error("Error deleting gold record:", error);
      res.status(500).json({ error: "Failed to delete gold record" });
    }
  });

  // Animal endpoints
  app.get("/api/animals", async (req, res) => {
    try {
      const { search } = req.query;
      let results;
      
      if (search) {
        results = await storage.searchAnimals(search as string);
      } else {
        results = await storage.getAllAnimals();
      }
      
      res.json(results);
    } catch (error) {
      console.error("Error fetching animal data:", error);
      res.status(500).json({ error: "Failed to fetch animal data" });
    }
  });

  app.post("/api/animals", async (req, res) => {
    try {
      const validatedData = insertAnimalSchema.parse(req.body);
      const animal = await storage.createAnimal(validatedData);
      res.status(201).json(animal);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      console.error("Error creating animal record:", error);
      res.status(500).json({ error: "Failed to create animal record" });
    }
  });

  app.put("/api/animals/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid ID format" });
      }
      
      const validatedData = animalSchema.partial().parse(req.body);
      const animal = await storage.updateAnimal(id, validatedData);
      
      if (!animal) {
        return res.status(404).json({ error: "Animal record not found" });
      }
      
      res.json(animal);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      console.error("Error updating animal record:", error);
      res.status(500).json({ error: "Failed to update animal record" });
    }
  });

  app.delete("/api/animals/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid ID format" });
      }
      
      const deleted = await storage.deleteAnimal(id);
      if (!deleted) {
        return res.status(404).json({ error: "Animal record not found" });
      }
      
      res.json({ message: "Animal record deleted successfully" });
    } catch (error) {
      console.error("Error deleting animal record:", error);
      res.status(500).json({ error: "Failed to delete animal record" });
    }
  });

  // Crops endpoints
  app.get("/api/crops", async (req, res) => {
    try {
      const { search } = req.query;
      let results;
      
      if (search) {
        results = await storage.searchCrops(search as string);
      } else {
        results = await storage.getAllCrops();
      }
      
      res.json(results);
    } catch (error) {
      console.error("Error fetching crops data:", error);
      res.status(500).json({ error: "Failed to fetch crops data" });
    }
  });

  app.post("/api/crops", async (req, res) => {
    try {
      const validatedData = insertCropsSchema.parse(req.body);
      const crops = await storage.createCrops(validatedData);
      res.status(201).json(crops);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      console.error("Error creating crops record:", error);
      res.status(500).json({ error: "Failed to create crops record" });
    }
  });

  app.put("/api/crops/:id", async (req, res) => {
    try {
      const crop_code = parseInt(req.params.id);
      if (isNaN(crop_code)) {
        return res.status(400).json({ error: "Invalid crop code format" });
      }
      
      const validatedData = cropsSchema.partial().parse(req.body);
      const crops = await storage.updateCrops(crop_code, validatedData);
      
      if (!crops) {
        return res.status(404).json({ error: "Crops record not found" });
      }
      
      res.json(crops);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      console.error("Error updating crops record:", error);
      res.status(500).json({ error: "Failed to update crops record" });
    }
  });

  app.delete("/api/crops/:id", async (req, res) => {
    try {
      const crop_code = parseInt(req.params.id);
      if (isNaN(crop_code)) {
        return res.status(400).json({ error: "Invalid crop code format" });
      }
      
      const deleted = await storage.deleteCrops(crop_code);
      if (!deleted) {
        return res.status(404).json({ error: "Crops record not found" });
      }
      
      res.json({ message: "Crops record deleted successfully" });
    } catch (error) {
      console.error("Error deleting crops record:", error);
      res.status(500).json({ error: "Failed to delete crops record" });
    }
  });

  // KCC endpoints
  app.get("/api/kcc", async (req, res) => {
    try {
      const { search, type } = req.query;
      let results;
      
      if (search) {
        results = await storage.searchKCC(search as string);
      } else if (type) {
        results = await storage.getKCCByType(type as string);
      } else {
        results = await storage.getAllKCC();
      }
      
      res.json(results);
    } catch (error) {
      console.error("Error fetching KCC data:", error);
      res.status(500).json({ error: "Failed to fetch KCC data" });
    }
  });

  app.post("/api/kcc", async (req, res) => {
    try {
      const validatedData = insertKCCSchema.parse(req.body);
      const kcc = await storage.createKCC(validatedData);
      res.status(201).json(kcc);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      console.error("Error creating KCC record:", error);
      res.status(500).json({ error: "Failed to create KCC record" });
    }
  });

  app.put("/api/kcc/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid ID format" });
      }
      
      const validatedData = kccSchema.partial().parse(req.body);
      const kcc = await storage.updateKCC(id, validatedData);
      
      if (!kcc) {
        return res.status(404).json({ error: "KCC record not found" });
      }
      
      res.json(kcc);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      console.error("Error updating KCC record:", error);
      res.status(500).json({ error: "Failed to update KCC record" });
    }
  });

  app.delete("/api/kcc/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid ID format" });
      }
      
      const deleted = await storage.deleteKCC(id);
      if (!deleted) {
        return res.status(404).json({ error: "KCC record not found" });
      }
      
      res.json({ message: "KCC record deleted successfully" });
    } catch (error) {
      console.error("Error deleting KCC record:", error);
      res.status(500).json({ error: "Failed to delete KCC record" });
    }
  });

  // User endpoints
  app.get("/api/users", async (req, res) => {
    try {
      const { search, loantype } = req.query;
      let results;
      
      if (search) {
        results = await storage.searchUsers(search as string);
      } else if (loantype) {
        results = await storage.getUsersByLoanType(loantype as string);
      } else {
        results = await storage.getAllUsers();
      }
      
      res.json(results);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });

  app.get("/api/users/:uNumber", async (req, res) => {
    try {
      const uNumber = req.params.uNumber;
      const user = await storage.getUserByUNumber(uNumber);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  app.post("/api/users", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(validatedData);
      res.status(201).json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      console.error("Error creating user:", error);
      res.status(500).json({ error: "Failed to create user" });
    }
  });

  app.put("/api/users/:id", async (req, res) => {
    try {
      const id = req.params.id;
      const validatedData = userSchema.partial().parse(req.body);
      const user = await storage.updateUser(id, validatedData);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      res.json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation failed", details: error.errors });
      }
      console.error("Error updating user:", error);
      res.status(500).json({ error: "Failed to update user" });
    }
  });

  app.delete("/api/users/:id", async (req, res) => {
    try {
      const id = req.params.id;
      const deleted = await storage.deleteUser(id);
      
      if (!deleted) {
        return res.status(404).json({ error: "User not found" });
      }
      
      res.json({ message: "User deleted successfully" });
    } catch (error) {
      console.error("Error deleting user:", error);
      res.status(500).json({ error: "Failed to delete user" });
    }
  });

  // Backup endpoints
  app.get("/api/backups", async (req, res) => {
    try {
      const backups = await storage.getAllBackups();
      res.json(backups);
    } catch (error) {
      console.error("Error fetching backups:", error);
      res.status(500).json({ error: "Failed to fetch backups" });
    }
  });

  app.post("/api/backups", async (req, res) => {
    try {
      const { name, data_types } = req.body;
      
      if (!name || !data_types || !Array.isArray(data_types)) {
        return res.status(400).json({ error: "Invalid backup request" });
      }

      const backup = await storage.createBackup({
        name,
        data_types,
        file_path: `/backups/${name}.json`,
        size: 1024, // Mock size
        status: "completed",
        createdAt: new Date(),
      });

      res.status(201).json(backup);
    } catch (error) {
      console.error("Error creating backup:", error);
      res.status(500).json({ error: "Failed to create backup" });
    }
  });

  app.delete("/api/backups/:id", async (req, res) => {
    try {
      const id = req.params.id;
      const deleted = await storage.deleteBackup(id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Backup not found" });
      }
      
      res.json({ message: "Backup deleted successfully" });
    } catch (error) {
      console.error("Error deleting backup:", error);
      res.status(500).json({ error: "Failed to delete backup" });
    }
  });

  // Export data endpoint
  app.post("/api/export", async (req, res) => {
    try {
      const { data_type } = req.body;
      let data;

      switch (data_type) {
        case 'gold':
          data = await storage.getAllGold();
          break;
        case 'animals':
          data = await storage.getAllAnimals();
          break;
        case 'crops':
          data = await storage.getAllCrops();
          break;
        case 'kcc':
          data = await storage.getAllKCC();
          break;
        case 'users':
          data = await storage.getAllUsers();
          break;
        default:
          return res.status(400).json({ error: "Invalid data type" });
      }

      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', `attachment; filename=${data_type}_export.json`);
      res.json(data);
    } catch (error) {
      console.error("Error exporting data:", error);
      res.status(500).json({ error: "Failed to export data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
