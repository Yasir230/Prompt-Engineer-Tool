import { z } from "zod";

// AI Platform types
export const aiPlatforms = ["chatgpt", "claude", "replit"] as const;
export type AIPlatform = typeof aiPlatforms[number];

// Template categories
export const templateCategories = [
  "coding",
  "analysis", 
  "creative",
  "debug"
] as const;
export type TemplateCategory = typeof templateCategories[number];

// Template schema
export const templateSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.enum(templateCategories),
  platform: z.enum(aiPlatforms),
  description: z.string(),
  structure: z.string(), // XML template structure
  placeholders: z.array(z.string()).optional(), // Editable sections
});

export type Template = z.infer<typeof templateSchema>;

// Generate XML request schema
export const generateXMLRequestSchema = z.object({
  prompt: z.string().min(1, "Prompt cannot be empty"),
  platform: z.enum(aiPlatforms),
  templateId: z.string().optional(),
  customTemplate: z.string().optional(),
});

export type GenerateXMLRequest = z.infer<typeof generateXMLRequestSchema>;

// Generate XML response schema
export const generateXMLResponseSchema = z.object({
  xml: z.string(),
  platform: z.enum(aiPlatforms),
  templateUsed: z.string().optional(),
});

export type GenerateXMLResponse = z.infer<typeof generateXMLResponseSchema>;

// Platform display names
export const platformDisplayNames: Record<AIPlatform, string> = {
  chatgpt: "ChatGPT",
  claude: "Claude",
  replit: "Replit Agent",
};

// Category display names
export const categoryDisplayNames: Record<TemplateCategory, string> = {
  coding: "Coding Task",
  analysis: "Analysis",
  creative: "Creative Writing",
  debug: "Debug Request",
};
