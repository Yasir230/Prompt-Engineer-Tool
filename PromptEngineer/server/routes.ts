import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  generateXMLRequestSchema, 
  type GenerateXMLResponse,
  aiPlatforms,
  type AIPlatform 
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // GET /api/templates/:platform - Fetch templates for a specific platform
  app.get("/api/templates/:platform", async (req, res) => {
    try {
      const platform = req.params.platform as AIPlatform;
      
      if (!aiPlatforms.includes(platform)) {
        return res.status(400).json({ 
          error: "Invalid platform. Must be one of: chatgpt, claude, replit" 
        });
      }

      const templates = await storage.getTemplates(platform);
      res.json(templates);
    } catch (error) {
      console.error("Error fetching templates:", error);
      res.status(500).json({ error: "Failed to fetch templates" });
    }
  });

  // POST /api/generate - Generate XML from prompt
  app.post("/api/generate", async (req, res) => {
    try {
      const validation = generateXMLRequestSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          error: "Invalid request", 
          details: validation.error.errors 
        });
      }

      const { prompt, platform, templateId } = validation.data;

      // Get all templates for the platform
      const templates = await storage.getTemplates(platform);
      
      // Find the selected template if provided
      const template = templateId 
        ? templates.find(t => t.id === templateId)
        : null;

      // Generate XML based on template or create a generic structure
      let xml: string;
      
      if (template) {
        // Use template structure and fill in placeholders with user prompt
        xml = generateFromTemplate(template.structure, prompt, template.placeholders || []);
      } else {
        // Create a generic XML structure
        xml = generateGenericXML(prompt, platform);
      }

      const response: GenerateXMLResponse = {
        xml,
        platform,
        templateUsed: template?.id,
      };

      res.json(response);
    } catch (error) {
      console.error("Error generating XML:", error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "Failed to generate XML" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Helper function to generate XML from template
function generateFromTemplate(
  structure: string, 
  prompt: string, 
  placeholders: string[]
): string {
  let result = structure;
  
  // For each placeholder, try to intelligently fill it from the prompt
  // This is a simple implementation - in production, you might use AI to extract values
  
  if (placeholders.length > 0) {
    // Split prompt into sentences or phrases
    const sentences = prompt.split(/[.!?]+/).filter(s => s.trim());
    const words = prompt.split(/\s+/).filter(w => w.trim());
    
    placeholders.forEach((placeholder, index) => {
      let value = "";
      
      // Use different parts of the prompt for different placeholders
      if (placeholder.includes("objective") || placeholder.includes("description") || placeholder.includes("subject")) {
        // Use first sentence or full prompt if short
        value = sentences[0]?.trim() || prompt.trim();
      } else if (placeholder.includes("requirement") || placeholder.includes("goal") || placeholder.includes("area")) {
        // Use subsequent sentences or full prompt
        value = sentences[index % sentences.length]?.trim() || prompt.trim();
      } else if (placeholder.includes("language") || placeholder.includes("framework")) {
        // Try to extract technology keywords
        const techKeywords = words.filter(w => 
          /^(javascript|typescript|python|react|vue|angular|node|express|django|flask)/i.test(w)
        );
        value = techKeywords[0] || "not specified";
      } else if (placeholder.includes("tone") || placeholder.includes("style")) {
        value = "professional and clear";
      } else if (placeholder.includes("length") || placeholder.includes("format")) {
        value = "as appropriate for the task";
      } else {
        // Generic: use parts of the prompt
        value = sentences[index % Math.max(sentences.length, 1)]?.trim() || prompt.trim();
      }
      
      // Replace placeholder in structure
      const pattern = new RegExp(`\\{${placeholder}\\}`, 'g');
      result = result.replace(pattern, escapeXml(value));
    });
  }
  
  return formatXml(result);
}

// Helper function to generate generic XML
function generateGenericXML(prompt: string, platform: AIPlatform): string {
  const timestamp = new Date().toISOString();
  
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<prompt platform="${platform}" generated="${timestamp}">
  <input>
    <user_prompt>${escapeXml(prompt)}</user_prompt>
  </input>
  <instructions>
    <instruction priority="high">Process the user's request thoroughly</instruction>
    <instruction priority="medium">Provide detailed and accurate responses</instruction>
    <instruction priority="medium">Consider edge cases and potential issues</instruction>
  </instructions>
  <context>
    <platform>${platform}</platform>
    <timestamp>${timestamp}</timestamp>
  </context>
  <output_requirements>
    <requirement>Clear and well-structured response</requirement>
    <requirement>Actionable information or code</requirement>
    <requirement>Follow best practices</requirement>
  </output_requirements>
</prompt>`;

  return formatXml(xml);
}

// Helper to escape XML special characters
function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Helper to format XML with proper indentation
function formatXml(xml: string): string {
  const PADDING = "  "; // 2 spaces per indent level
  const reg = /(>)(<)(\/*)/g;
  let formatted = "";
  let pad = 0;

  xml = xml.replace(reg, "$1\n$2$3");

  xml.split("\n").forEach((node) => {
    let indent = 0;
    if (node.match(/.+<\/\w[^>]*>$/)) {
      indent = 0;
    } else if (node.match(/^<\/\w/) && pad > 0) {
      pad -= 1;
    } else if (node.match(/^<\w[^>]*[^\/]>.*$/)) {
      indent = 1;
    } else {
      indent = 0;
    }

    formatted += PADDING.repeat(pad) + node + "\n";
    pad += indent;
  });

  return formatted.trim();
}
