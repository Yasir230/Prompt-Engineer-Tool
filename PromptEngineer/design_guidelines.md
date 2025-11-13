# XML Prompt Generator - Design Guidelines

## Design Approach
**Hybrid Approach**: Developer-focused design system inspired by Linear, VS Code, and Vercel's technical precision, combined with Material Design principles for information density.

**Core Principles**:
- Technical clarity over visual flair
- Scannable information hierarchy
- Code-first interface patterns
- Efficient workflows for power users

---

## Typography System

**Font Stack**: 
- Interface: Inter or similar (Google Fonts)
- Code/XML: JetBrains Mono or Fira Code (monospace with ligatures)

**Hierarchy**:
- Page title: text-3xl font-semibold
- Section headers: text-lg font-medium
- Body text: text-sm font-normal
- Code/XML: text-sm font-mono
- Labels: text-xs font-medium uppercase tracking-wide

---

## Layout System

**Spacing Primitives**: Tailwind units of 2, 3, 4, 6, 8, 12, 16

**Core Layout Structure**:
- Fixed header (h-16) with navigation and platform switcher
- Main content: Split-pane editor layout (50/50 responsive to 100% mobile stack)
- Left pane: Input area with template selector
- Right pane: Generated XML output with syntax highlighting
- Bottom action bar: Copy, export, settings controls

**Container Strategy**:
- Full-width application (no centered max-width containers)
- Inner content padding: px-6 md:px-8
- Section spacing: py-4 to py-8

---

## Component Library

### Header Navigation
- Logo + title left-aligned
- Platform tabs (ChatGPT | Claude | Replit) - pill-style selector
- Settings icon right-aligned
- Border bottom separator

### Input Section
- Template dropdown (pre-built structures: Coding Task, Analysis, Creative Writing, Debug Request)
- Textarea with placeholder guidance, min-height of 16 rows
- Character counter bottom-right
- Quick-insert buttons for common XML tags

### Output Section  
- Syntax-highlighted XML preview using Monaco Editor or Prism.js
- Line numbers enabled
- Copy to clipboard button (top-right, always visible)
- Download as .xml button
- Auto-scrolls to match input cursor position

### Template Library Panel (Collapsible Sidebar)
- Width: w-64 on desktop, full-width drawer on mobile
- Categorized list: Group by platform and use case
- Preview on hover showing XML structure snippet
- One-click insertion into editor

### Action Buttons
- Primary: "Generate XML" - prominent, bottom of input pane
- Secondary: "Copy", "Download", "Reset" - outlined style
- Icon buttons: Settings, templates toggle - minimal 40x40 touch targets

---

## Interaction Patterns

**Real-time Generation**: 
- Debounced auto-generation after 800ms of typing pause
- Loading spinner overlay on output pane during generation
- Smooth opacity transitions (transition-opacity duration-200)

**Copy Feedback**:
- Button text changes to "Copied!" with checkmark icon
- Subtle success border pulse on output pane
- Resets after 2 seconds

**Template Selection**:
- Populates input with structured template
- Highlights editable sections with subtle background treatment
- Shows platform compatibility badges

---

## Responsive Behavior

**Desktop (lg:)**: Side-by-side editor panes with draggable divider
**Tablet (md:)**: Stacked panes with tab switcher (Input | Output)
**Mobile (base)**: Full-width stack, sticky "Generate" button at bottom

---

## Accessibility
- Focus indicators on all interactive elements (ring-2 ring-offset-2)
- Keyboard shortcuts: Cmd/Ctrl+Enter to generate, Cmd/Ctrl+C on output to copy
- ARIA labels for icon-only buttons
- Skip-to-content link for keyboard navigation
- Minimum contrast ratio 4.5:1 for all text

---

## Images
**No hero images** - This is a utility application prioritizing function over marketing visuals. All visual elements are UI components (code editors, syntax highlighting, interface chrome).

---

## Special Considerations

**Code Display**:
- Use proper XML syntax highlighting (tags, attributes, values distinct)
- Indentation: 2 spaces, visible with subtle guides
- Bracket matching on hover
- Collapsible XML nodes for long outputs

**Error States**:
- Invalid XML validation warnings inline
- Schema validation errors with line numbers
- Helpful tooltips explaining required structure

**Performance**:
- Lazy load Monaco editor if used
- Virtual scrolling for long XML outputs
- Debounce all auto-generation triggers