import { type Template, type AIPlatform } from "@shared/schema";

export interface IStorage {
  getTemplates(platform: AIPlatform): Promise<Template[]>;
}

export class MemStorage implements IStorage {
  private templates: Map<string, Template>;

  constructor() {
    this.templates = new Map();
    this.initializeTemplates();
  }

  private initializeTemplates() {
    // ChatGPT Templates
    const chatgptTemplates: Template[] = [
      {
        id: "chatgpt-coding",
        name: "Coding Task",
        category: "coding",
        platform: "chatgpt",
        description: "Structure a coding task with requirements and constraints",
        structure: `<task>
  <objective>{objective}</objective>
  <requirements>
    <requirement>{requirement1}</requirement>
  </requirements>
  <constraints>
    <constraint>{constraint1}</constraint>
  </constraints>
  <output_format>{format}</output_format>
</task>`,
        placeholders: ["objective", "requirement1", "constraint1", "format"],
      },
      {
        id: "chatgpt-analysis",
        name: "Analysis Task",
        category: "analysis",
        platform: "chatgpt",
        description: "Analyze data or content with specific focus areas",
        structure: `<analysis>
  <subject>{subject}</subject>
  <focus_areas>
    <area>{area1}</area>
  </focus_areas>
  <output_requirements>
    <requirement>{requirement}</requirement>
  </output_requirements>
</analysis>`,
        placeholders: ["subject", "area1", "requirement"],
      },
      {
        id: "chatgpt-creative",
        name: "Creative Writing",
        category: "creative",
        platform: "chatgpt",
        description: "Generate creative content with style and tone specifications",
        structure: `<creative_task>
  <type>{type}</type>
  <topic>{topic}</topic>
  <style>{style}</style>
  <tone>{tone}</tone>
  <length>{length}</length>
  <additional_notes>{notes}</additional_notes>
</creative_task>`,
        placeholders: ["type", "topic", "style", "tone", "length", "notes"],
      },
      {
        id: "chatgpt-debug",
        name: "Debug Request",
        category: "debug",
        platform: "chatgpt",
        description: "Debug code with error context and expected behavior",
        structure: `<debug_request>
  <issue_description>{description}</issue_description>
  <error_message>{error}</error_message>
  <expected_behavior>{expected}</expected_behavior>
  <attempted_solutions>{attempts}</attempted_solutions>
</debug_request>`,
        placeholders: ["description", "error", "expected", "attempts"],
      },
    ];

    // Claude Templates
    const claudeTemplates: Template[] = [
      {
        id: "claude-coding",
        name: "Coding Task",
        category: "coding",
        platform: "claude",
        description: "Detailed coding task with context and specifications",
        structure: `<coding_task>
  <context>{context}</context>
  <objective>{objective}</objective>
  <technical_requirements>
    <language>{language}</language>
    <frameworks>{frameworks}</frameworks>
    <constraints>{constraints}</constraints>
  </technical_requirements>
  <success_criteria>
    <criterion>{criterion1}</criterion>
  </success_criteria>
</coding_task>`,
        placeholders: ["context", "objective", "language", "frameworks", "constraints", "criterion1"],
      },
      {
        id: "claude-analysis",
        name: "Analysis Task",
        category: "analysis",
        platform: "claude",
        description: "Comprehensive analysis with methodology and deliverables",
        structure: `<analysis_request>
  <subject>{subject}</subject>
  <analysis_type>{type}</analysis_type>
  <methodology>{methodology}</methodology>
  <key_questions>
    <question>{question1}</question>
  </key_questions>
  <deliverables>
    <deliverable>{deliverable1}</deliverable>
  </deliverables>
</analysis_request>`,
        placeholders: ["subject", "type", "methodology", "question1", "deliverable1"],
      },
      {
        id: "claude-creative",
        name: "Creative Writing",
        category: "creative",
        platform: "claude",
        description: "Creative writing with detailed style and content specifications",
        structure: `<creative_writing>
  <format>{format}</format>
  <subject>{subject}</subject>
  <audience>{audience}</audience>
  <tone_and_style>
    <tone>{tone}</tone>
    <voice>{voice}</voice>
    <perspective>{perspective}</perspective>
  </tone_and_style>
  <content_requirements>
    <requirement>{requirement1}</requirement>
  </content_requirements>
  <length_specification>{length}</length_specification>
</creative_writing>`,
        placeholders: ["format", "subject", "audience", "tone", "voice", "perspective", "requirement1", "length"],
      },
      {
        id: "claude-debug",
        name: "Debug Request",
        category: "debug",
        platform: "claude",
        description: "Structured debugging with system context and diagnostics",
        structure: `<debugging_request>
  <problem_statement>{problem}</problem_statement>
  <system_context>
    <environment>{environment}</environment>
    <version>{version}</version>
  </system_context>
  <error_details>
    <error_message>{error}</error_message>
    <stack_trace>{stack_trace}</stack_trace>
  </error_details>
  <reproduction_steps>
    <step>{step1}</step>
  </reproduction_steps>
  <expected_vs_actual>
    <expected>{expected}</expected>
    <actual>{actual}</actual>
  </expected_vs_actual>
</debugging_request>`,
        placeholders: ["problem", "environment", "version", "error", "stack_trace", "step1", "expected", "actual"],
      },
    ];

    // Replit Agent Templates
    const replitTemplates: Template[] = [
      {
        id: "replit-coding",
        name: "Coding Task",
        category: "coding",
        platform: "replit",
        description: "Full-stack development task with implementation details",
        structure: `<task>
  <description>{description}</description>
  <requirements>
    <requirement priority="high">{requirement1}</requirement>
  </requirements>
  <technical_stack>
    <frontend>{frontend}</frontend>
    <backend>{backend}</backend>
    <database>{database}</database>
  </technical_stack>
  <implementation_notes>{notes}</implementation_notes>
  <success_criteria>{criteria}</success_criteria>
</task>`,
        placeholders: ["description", "requirement1", "frontend", "backend", "database", "notes", "criteria"],
      },
      {
        id: "replit-analysis",
        name: "Analysis Task",
        category: "analysis",
        platform: "replit",
        description: "Code or architecture analysis with specific focus",
        structure: `<analysis>
  <target>{target}</target>
  <analysis_goals>
    <goal>{goal1}</goal>
  </analysis_goals>
  <focus_areas>
    <area>{area1}</area>
  </focus_areas>
  <output_format>{format}</output_format>
</analysis>`,
        placeholders: ["target", "goal1", "area1", "format"],
      },
      {
        id: "replit-creative",
        name: "UI/UX Design",
        category: "creative",
        platform: "replit",
        description: "Design and build user interfaces with specifications",
        structure: `<design_task>
  <component_type>{type}</component_type>
  <description>{description}</description>
  <design_requirements>
    <style>{style}</style>
    <responsiveness>{responsiveness}</responsiveness>
    <accessibility>{accessibility}</accessibility>
  </design_requirements>
  <functionality>
    <feature>{feature1}</feature>
  </functionality>
  <technical_constraints>{constraints}</technical_constraints>
</design_task>`,
        placeholders: ["type", "description", "style", "responsiveness", "accessibility", "feature1", "constraints"],
      },
      {
        id: "replit-debug",
        name: "Debug & Fix",
        category: "debug",
        platform: "replit",
        description: "Debug application issues with context and logs",
        structure: `<debug_task>
  <issue>{issue}</issue>
  <affected_components>
    <component>{component1}</component>
  </affected_components>
  <error_logs>{logs}</error_logs>
  <steps_to_reproduce>
    <step>{step1}</step>
  </steps_to_reproduce>
  <expected_behavior>{expected}</expected_behavior>
  <additional_context>{context}</additional_context>
</debug_task>`,
        placeholders: ["issue", "component1", "logs", "step1", "expected", "context"],
      },
    ];

    // Store all templates
    [...chatgptTemplates, ...claudeTemplates, ...replitTemplates].forEach(template => {
      this.templates.set(template.id, template);
    });
  }

  async getTemplates(platform: AIPlatform): Promise<Template[]> {
    return Array.from(this.templates.values()).filter(
      template => template.platform === platform
    );
  }
}

export const storage = new MemStorage();
