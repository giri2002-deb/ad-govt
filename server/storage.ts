import { Gold, Animal, Crops, KCC, User, Backup, InsertGold, InsertAnimal, InsertCrops, InsertKCC, InsertUser, InsertBackup } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Gold operations
  getGold(id: number): Promise<Gold | undefined>;
  getAllGold(): Promise<Gold[]>;
  createGold(gold: InsertGold): Promise<Gold>;
  updateGold(id: number, gold: Partial<Gold>): Promise<Gold | undefined>;
  deleteGold(id: number): Promise<boolean>;
  searchGold(query: string): Promise<Gold[]>;

  // Animal operations
  getAnimal(id: number): Promise<Animal | undefined>;
  getAllAnimals(): Promise<Animal[]>;
  createAnimal(animal: InsertAnimal): Promise<Animal>;
  updateAnimal(id: number, animal: Partial<Animal>): Promise<Animal | undefined>;
  deleteAnimal(id: number): Promise<boolean>;
  searchAnimals(query: string): Promise<Animal[]>;

  // Crops operations
  getCrops(crop_code: number): Promise<Crops | undefined>;
  getAllCrops(): Promise<Crops[]>;
  createCrops(crops: InsertCrops): Promise<Crops>;
  updateCrops(crop_code: number, crops: Partial<Crops>): Promise<Crops | undefined>;
  deleteCrops(crop_code: number): Promise<boolean>;
  searchCrops(query: string): Promise<Crops[]>;

  // KCC operations
  getKCC(id: number): Promise<KCC | undefined>;
  getAllKCC(): Promise<KCC[]>;
  getKCCByType(type: string): Promise<KCC[]>;
  createKCC(kcc: InsertKCC): Promise<KCC>;
  updateKCC(id: number, kcc: Partial<KCC>): Promise<KCC | undefined>;
  deleteKCC(id: number): Promise<boolean>;
  searchKCC(query: string): Promise<KCC[]>;

  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUNumber(uNumber: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  getUsersByLoanType(loanType: string): Promise<User[]>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<User>): Promise<User | undefined>;
  deleteUser(id: string): Promise<boolean>;
  searchUsers(query: string): Promise<User[]>;

  // Backup operations
  getBackup(id: string): Promise<Backup | undefined>;
  getAllBackups(): Promise<Backup[]>;
  createBackup(backup: InsertBackup): Promise<Backup>;
  deleteBackup(id: string): Promise<boolean>;

  // Data aggregation
  getStats(): Promise<{
    totalUsers: number;
    goldRecords: number;
    cropRecords: number;
    activeKCC: number;
    recentActivity: Array<{
      type: string;
      message: string;
      timestamp: Date;
    }>;
  }>;
}

export class MemStorage implements IStorage {
  private gold: Map<number, Gold>;
  private animals: Map<number, Animal>;
  private crops: Map<number, Crops>;
  private kcc: Map<number, KCC>;
  private users: Map<string, User>;
  private backups: Map<string, Backup>;
  private goldIdCounter: number;
  private animalIdCounter: number;
  private cropsIdCounter: number;
  private kccIdCounter: number;

  constructor() {
    this.gold = new Map();
    this.animals = new Map();
    this.crops = new Map();
    this.kcc = new Map();
    this.users = new Map();
    this.backups = new Map();
    this.goldIdCounter = 1;
    this.animalIdCounter = 1;
    this.cropsIdCounter = 1;
    this.kccIdCounter = 1;
  }

  // Gold operations
  async getGold(id: number): Promise<Gold | undefined> {
    return this.gold.get(id);
  }

  async getAllGold(): Promise<Gold[]> {
    return Array.from(this.gold.values());
  }

  async createGold(gold: InsertGold): Promise<Gold> {
    const id = this.goldIdCounter++;
    const newGold: Gold = {
      ...gold,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.gold.set(id, newGold);
    return newGold;
  }

  async updateGold(id: number, gold: Partial<Gold>): Promise<Gold | undefined> {
    const existing = this.gold.get(id);
    if (!existing) return undefined;
    
    const updated: Gold = {
      ...existing,
      ...gold,
      id,
      updatedAt: new Date(),
    };
    this.gold.set(id, updated);
    return updated;
  }

  async deleteGold(id: number): Promise<boolean> {
    return this.gold.delete(id);
  }

  async searchGold(query: string): Promise<Gold[]> {
    const allGold = Array.from(this.gold.values());
    return allGold.filter(item => 
      item.type.toLowerCase().includes(query.toLowerCase()) ||
      item.purity.toLowerCase().includes(query.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(query.toLowerCase()))
    );
  }

  // Animal operations
  async getAnimal(id: number): Promise<Animal | undefined> {
    return this.animals.get(id);
  }

  async getAllAnimals(): Promise<Animal[]> {
    return Array.from(this.animals.values());
  }

  async createAnimal(animal: InsertAnimal): Promise<Animal> {
    const id = this.animalIdCounter++;
    const newAnimal: Animal = {
      ...animal,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.animals.set(id, newAnimal);
    return newAnimal;
  }

  async updateAnimal(id: number, animal: Partial<Animal>): Promise<Animal | undefined> {
    const existing = this.animals.get(id);
    if (!existing) return undefined;
    
    const updated: Animal = {
      ...existing,
      ...animal,
      id,
      updatedAt: new Date(),
    };
    this.animals.set(id, updated);
    return updated;
  }

  async deleteAnimal(id: number): Promise<boolean> {
    return this.animals.delete(id);
  }

  async searchAnimals(query: string): Promise<Animal[]> {
    const allAnimals = Array.from(this.animals.values());
    return allAnimals.filter(item => 
      item.type.toLowerCase().includes(query.toLowerCase()) ||
      item.breed.toLowerCase().includes(query.toLowerCase()) ||
      item.location.toLowerCase().includes(query.toLowerCase())
    );
  }

  // Crops operations
  async getCrops(crop_code: number): Promise<Crops | undefined> {
    return this.crops.get(crop_code);
  }

  async getAllCrops(): Promise<Crops[]> {
    return Array.from(this.crops.values());
  }

  async createCrops(crops: InsertCrops): Promise<Crops> {
    const crop_code = this.cropsIdCounter++;
    const newCrops: Crops = {
      ...crops,
      crop_code,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.crops.set(crop_code, newCrops);
    return newCrops;
  }

  async updateCrops(crop_code: number, crops: Partial<Crops>): Promise<Crops | undefined> {
    const existing = this.crops.get(crop_code);
    if (!existing) return undefined;
    
    const updated: Crops = {
      ...existing,
      ...crops,
      crop_code,
      updatedAt: new Date(),
    };
    this.crops.set(crop_code, updated);
    return updated;
  }

  async deleteCrops(crop_code: number): Promise<boolean> {
    return this.crops.delete(crop_code);
  }

  async searchCrops(query: string): Promise<Crops[]> {
    const allCrops = Array.from(this.crops.values());
    return allCrops.filter(item => 
      item.crop_name.toLowerCase().includes(query.toLowerCase()) ||
      item.variety.toLowerCase().includes(query.toLowerCase()) ||
      item.location.toLowerCase().includes(query.toLowerCase())
    );
  }

  // KCC operations
  async getKCC(id: number): Promise<KCC | undefined> {
    return this.kcc.get(id);
  }

  async getAllKCC(): Promise<KCC[]> {
    return Array.from(this.kcc.values());
  }

  async getKCCByType(type: string): Promise<KCC[]> {
    const allKCC = Array.from(this.kcc.values());
    return allKCC.filter(item => item.loan_type.toLowerCase() === type.toLowerCase());
  }

  async createKCC(kcc: InsertKCC): Promise<KCC> {
    const id = this.kccIdCounter++;
    const newKCC: KCC = {
      ...kcc,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.kcc.set(id, newKCC);
    return newKCC;
  }

  async updateKCC(id: number, kcc: Partial<KCC>): Promise<KCC | undefined> {
    const existing = this.kcc.get(id);
    if (!existing) return undefined;
    
    const updated: KCC = {
      ...existing,
      ...kcc,
      id,
      updatedAt: new Date(),
    };
    this.kcc.set(id, updated);
    return updated;
  }

  async deleteKCC(id: number): Promise<boolean> {
    return this.kcc.delete(id);
  }

  async searchKCC(query: string): Promise<KCC[]> {
    const allKCC = Array.from(this.kcc.values());
    return allKCC.filter(item => 
      item.farmer_name.toLowerCase().includes(query.toLowerCase()) ||
      item.application_id.toLowerCase().includes(query.toLowerCase()) ||
      item.farmer_id.toLowerCase().includes(query.toLowerCase())
    );
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUNumber(uNumber: string): Promise<User | undefined> {
    const allUsers = Array.from(this.users.values());
    return allUsers.find(user => user["உ_எண்"] === uNumber);
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async getUsersByLoanType(loanType: string): Promise<User[]> {
    const allUsers = Array.from(this.users.values());
    return allUsers.filter(user => user.loantype?.toLowerCase() === loanType.toLowerCase());
  }

  async createUser(user: InsertUser): Promise<User> {
    const id = randomUUID();
    const newUser: User = {
      ...user,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(id, newUser);
    return newUser;
  }

  async updateUser(id: string, user: Partial<User>): Promise<User | undefined> {
    const existing = this.users.get(id);
    if (!existing) return undefined;
    
    const updated: User = {
      ...existing,
      ...user,
      id,
      updatedAt: new Date(),
    };
    this.users.set(id, updated);
    return updated;
  }

  async deleteUser(id: string): Promise<boolean> {
    return this.users.delete(id);
  }

  async searchUsers(query: string): Promise<User[]> {
    const allUsers = Array.from(this.users.values());
    return allUsers.filter(user => 
      user["பெயர்"].toLowerCase().includes(query.toLowerCase()) ||
      user["உ_எண்"].includes(query) ||
      user["ஆதார்_எண்"].includes(query)
    );
  }

  // Backup operations
  async getBackup(id: string): Promise<Backup | undefined> {
    return this.backups.get(id);
  }

  async getAllBackups(): Promise<Backup[]> {
    return Array.from(this.backups.values());
  }

  async createBackup(backup: InsertBackup): Promise<Backup> {
    const id = randomUUID();
    const newBackup: Backup = {
      ...backup,
      id,
    };
    this.backups.set(id, newBackup);
    return newBackup;
  }

  async deleteBackup(id: string): Promise<boolean> {
    return this.backups.delete(id);
  }

  async getStats(): Promise<{
    totalUsers: number;
    goldRecords: number;
    cropRecords: number;
    activeKCC: number;
    recentActivity: Array<{
      type: string;
      message: string;
      timestamp: Date;
    }>;
  }> {
    const totalUsers = this.users.size;
    const goldRecords = this.gold.size;
    const cropRecords = this.crops.size;
    const activeKCC = Array.from(this.kcc.values()).filter(k => k.status === 'approved' || k.status === 'disbursed').length;

    const recentActivity = [
      { type: 'user', message: 'New user registered', timestamp: new Date() },
      { type: 'gold', message: 'Gold record updated', timestamp: new Date() },
      { type: 'crops', message: 'New crop data imported', timestamp: new Date() },
      { type: 'kcc', message: 'KCC application approved', timestamp: new Date() },
      { type: 'system', message: 'System backup completed', timestamp: new Date() },
    ];

    return {
      totalUsers,
      goldRecords,
      cropRecords,
      activeKCC,
      recentActivity,
    };
  }
}

export const storage = new MemStorage();
