# XML Prompt Generator

## Overview
A professional web application that converts simple user prompts into detailed XML-formatted prompts for AI systems (ChatGPT, Claude, and Replit Agent). Features a developer-focused design with syntax highlighting, real-time generation, and comprehensive template library.

**Live URL**: Visit your Replit application URL to access the generator

## Current State
✅ **Production Ready** - All MVP features implemented and tested

### Features Implemented
- **Multi-Platform Support**: Templates for ChatGPT, Claude, and Replit Agent (12 total templates)
- **Template Library**: 4 categories per platform (Coding Task, Analysis, Creative Writing, Debug Request)
- **Real-Time Generation**: Debounced auto-generation (800ms) with race condition prevention
- **Syntax Highlighting**: XML output with line numbers using react-syntax-highlighter
- **Smart Template Selection**: Pre-populates prompts with placeholder guidance
- **Copy/Download**: Copy to clipboard with visual feedback, download as .xml file
- **Responsive Design**: Split-pane on desktop, stacked on mobile
- **Keyboard Shortcuts**: Cmd/Ctrl+Enter to generate
- **Error Handling**: Beautiful loading states, error alerts, empty states

## Recent Changes (November 13, 2025)
- ✅ Implemented complete schema-first architecture
- ✅ Built all frontend components with exceptional visual polish
- ✅ Created comprehensive template library with 12 pre-built templates
- ✅ Implemented XML generation with intelligent placeholder filling
- ✅ Fixed JSON response parsing bug in mutation
- ✅ Added race condition prevention for debounced generation
- ✅ Implemented template placeholder detection to prevent auto-generation on template selection
- ✅ All e2e tests passing with special character escaping verified

## Project Architecture

### Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI, Wouter (routing)
- **Backend**: Express.js, TypeScript
- **Data**: In-memory storage (MemStorage)
- **Syntax Highlighting**: react-syntax-highlighter with atom themes
- **Fonts**: Inter (UI), JetBrains Mono (code)

### Directory Structure
```
client/
  src/
    components/
      header.tsx              # Platform selector tabs
      input-panel.tsx         # Template selector + prompt input
      output-panel.tsx        # XML display with syntax highlighting
    pages/
      home.tsx               # Main application page
server/
  storage.ts                # Template library (12 templates)
  routes.ts                 # API endpoints (/api/templates, /api/generate)
shared/
  schema.ts                 # TypeScript types and Zod schemas
```

### API Endpoints

**GET /api/templates/:platform**
- Returns templates for specified platform (chatgpt, claude, replit)
- Response: Array of Template objects

**POST /api/generate**
- Request: `{ prompt: string, platform: AIPlatform, templateId?: string }`
- Response: `{ xml: string, platform: AIPlatform, templateUsed?: string }`
- Intelligently fills template placeholders or generates generic XML
- All user input is properly XML-escaped (&, <, >, ", ')

## Key Implementation Details

### XML Escaping
All user input is escaped using the `escapeXml()` function before insertion into XML structure. This prevents invalid XML from special characters like `<`, `&`, `>`, `"`, `'`.

### Debounced Generation
- Auto-generates after 800ms of inactivity
- Skips if generation already in progress (`generateMutation.isPending`)
- Skips if prompt is unchanged template placeholder text
- User can manually trigger with "Generate XML" button or Cmd/Ctrl+Enter

### Template System
Each template includes:
- `structure`: XML template with `{placeholder}` markers
- `placeholders`: Array of placeholder names to fill
- `description`: Helper text for users
- `category`: coding, analysis, creative, or debug

The backend intelligently fills placeholders by:
- Using first sentence for objective/subject fields
- Extracting technology keywords for language/framework fields
- Distributing remaining prompt content across other placeholders

### State Management
- Platform switching resets template selection and output
- Reset button clears all state
- Template selection pre-populates prompt with guidance
- Copy button shows "Copied!" feedback for 2 seconds

## Development Guidelines

### Design System
- Follow `design_guidelines.md` for all visual decisions
- Use Inter font for UI, JetBrains Mono for code
- Spacing: Tailwind units of 2, 3, 4, 6, 8
- Colors: Defined in `index.css` with light/dark mode support

### Running the Project
```bash
npm run dev
```
Server runs on port 5000 (frontend and backend on same port via Vite proxy)

### Adding New Templates
1. Update `server/storage.ts` in `initializeTemplates()`
2. Add template object with structure and placeholders
3. Ensure platform and category match schema enums

### Testing
E2E tests verify:
- Template pre-population
- XML special character escaping
- Debounced auto-generation
- Copy/download functionality
- Platform switching behavior

## User Preferences
- Clean, developer-focused interface
- No mock data - all features functional
- Professional visual quality with attention to detail
- Fast, responsive interactions

## Next Phase Ideas
1. User accounts to save custom templates
2. Template sharing and community library
3. Drag-and-drop XML node editor
4. Prompt history and favorites
5. XML schema validation with error highlighting
6. Export/import template functionality
