import { z } from "zod";

// Gold Records Schema
export const goldSchema = z.object({
  id: z.number().optional(),
  type: z.enum(["jewelry", "coins", "bars"]),
  weight: z.number().positive(),
  purity: z.enum(["24K", "22K", "18K", "14K"]),
  value: z.number().positive(),
  description: z.string().optional(),
  status: z.enum(["active", "verified", "pending"]).default("pending"),
  images: z.array(z.string()).optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

// Animal Records Schema
export const animalSchema = z.object({
  id: z.number().optional(),
  type: z.string(),
  breed: z.string(),
  age: z.number().positive(),
  weight: z.number().positive(),
  health_status: z.enum(["healthy", "sick", "recovered"]),
  vaccination_status: z.boolean(),
  owner_id: z.string(),
  location: z.string(),
  value: z.number().positive(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

// Crops Records Schema
export const cropsSchema = z.object({
  crop_code: z.number().optional(),
  crop_name: z.string(),
  variety: z.string(),
  area: z.number().positive(),
  yield_per_area: z.number().positive(),
  season: z.enum(["kharif", "rabi", "summer"]),
  irrigation_type: z.string(),
  soil_type: z.string(),
  farmer_id: z.string(),
  location: z.string(),
  estimated_value: z.number().positive(),
  status: z.enum(["planted", "growing", "harvested", "sold"]).default("planted"),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

// KCC Records Schema
export const kccSchema = z.object({
  id: z.number().optional(),
  application_id: z.string(),
  farmer_id: z.string(),
  farmer_name: z.string(),
  aadhaar: z.string(),
  loan_amount: z.number().positive(),
  loan_type: z.enum(["KCC", "KCCAH"]),
  status: z.enum(["pending", "approved", "rejected", "disbursed"]).default("pending"),
  crop_details: z.array(z.object({
    crop_name: z.string(),
    area: z.number(),
    estimated_yield: z.number(),
  })).optional(),
  collateral: z.string().optional(),
  documents: z.array(z.string()).optional(),
  userjson: z.any().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

// User Schema
export const userSchema = z.object({
  id: z.string().optional(),
  "உ_எண்": z.string(),
  "பெயர்": z.string(),
  "ஆதார்_எண்": z.string(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  address: z.string().optional(),
  loantype: z.enum(["KCC", "KCCAH"]).optional(),
  userjson: z.any().optional(),
  status: z.enum(["active", "inactive", "suspended"]).default("active"),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

// Backup Schema
export const backupSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  data_types: z.array(z.enum(["gold", "animal", "crops", "kcc", "users"])),
  file_path: z.string(),
  size: z.number(),
  status: z.enum(["creating", "completed", "failed"]),
  createdAt: z.date(),
});

// Export types
export type Gold = z.infer<typeof goldSchema>;
export type Animal = z.infer<typeof animalSchema>;
export type Crops = z.infer<typeof cropsSchema>;
export type KCC = z.infer<typeof kccSchema>;
export type User = z.infer<typeof userSchema>;
export type Backup = z.infer<typeof backupSchema>;

// Insert schemas (omit auto-generated fields)
export const insertGoldSchema = goldSchema.omit({ id: true, createdAt: true, updatedAt: true });
export const insertAnimalSchema = animalSchema.omit({ id: true, createdAt: true, updatedAt: true });
export const insertCropsSchema = cropsSchema.omit({ crop_code: true, createdAt: true, updatedAt: true });
export const insertKCCSchema = kccSchema.omit({ id: true, createdAt: true, updatedAt: true });
export const insertUserSchema = userSchema.omit({ id: true, createdAt: true, updatedAt: true });
export const insertBackupSchema = backupSchema.omit({ id: true });

export type InsertGold = z.infer<typeof insertGoldSchema>;
export type InsertAnimal = z.infer<typeof insertAnimalSchema>;
export type InsertCrops = z.infer<typeof insertCropsSchema>;
export type InsertKCC = z.infer<typeof insertKCCSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertBackup = z.infer<typeof insertBackupSchema>;
