# XML Prompt Generator

Convert simple prompts into detailed XML-formatted prompts for ChatGPT, Claude, and Replit Agent. Professional XML prompt generation made easy.

![XML Prompt Generator](https://img.shields.io/badge/Built%20with-React%20%2B%20TypeScript-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **Multi-Platform Support**: Generate XML prompts for ChatGPT, Claude, and Replit Agent
- **Template Library**: Pre-built templates for coding, writing, analysis, and more
- **Modern UI**: Clean, responsive design with dark mode support
- **Mobile-Friendly**: Optimized for all screen sizes and devices
- **Real-Time Generation**: Instant XML prompt conversion
- **Export Options**: Copy or download generated XML

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **UI Components**: shadcn/ui, Radix UI
- **Styling**: Tailwind CSS
- **Backend**: Express, Node.js
- **Data Management**: In-memory storage

## Getting Started

### Prerequisites

- Node.js 18+ installed on your system
- npm or pnpm package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/xml-prompt-generator.git
cd xml-prompt-generator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5000`

## Deployment

### Deploy to Replit

This project is optimized for Replit deployment:

1. Fork this repository to your GitHub account
2. Go to [Replit](https://replit.com)
3. Click "Create Repl" → "Import from GitHub"
4. Paste your repository URL
5. Click "Import from GitHub"
6. Replit will automatically detect the configuration and run the app

### Deploy to GitHub Pages (Static Export)

To deploy the frontend as a static site to GitHub Pages:

1. Update `vite.config.ts` to add a base path:
```typescript
export default defineConfig({
  base: '/xml-prompt-generator/',
  // ... rest of config
})
```

2. Build the static files:
```bash
npm run build
```

3. Deploy the `dist` folder to GitHub Pages using GitHub Actions or manually

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

Follow the prompts to deploy your application.

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

3. Deploy:
```bash
netlify deploy --prod
```

### Deploy to Render

1. Push your code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com)
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Environment**: Node

## GitHub Setup Instructions

### Push to GitHub

If you're starting from Replit and want to push to GitHub:

1. Create a new repository on GitHub (don't initialize with README)

2. In your Replit workspace, open the Git pane (left sidebar)

3. Initialize Git and push:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/xml-prompt-generator.git
git push -u origin main
```

### Clone from GitHub

To clone this project from GitHub to work locally:

```bash
git clone https://github.com/YOUR_USERNAME/xml-prompt-generator.git
cd xml-prompt-generator
npm install
npm run dev
```

## Project Structure

```
xml-prompt-generator/
├── client/              # Frontend React application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── lib/         # Utilities and helpers
│   │   └── main.tsx     # Entry point
│   └── index.html
├── server/              # Backend Express server
│   ├── routes.ts        # API routes
│   └── storage.ts       # Data storage interface
├── shared/              # Shared types and schemas
│   └── schema.ts        # TypeScript types
└── package.json
```

## API Endpoints

- `GET /api/templates/:platform` - Get templates for a specific platform
- `POST /api/generate` - Generate XML from a prompt

## Token Limits

- **Prompt Input**: 128K - 200K tokens (~96K - 150K words)
- **Generated XML**: 16K - 64K tokens (~12K - 48K words)

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Adding New Templates

Templates are defined in `server/storage.ts`. To add a new template:

```typescript
{
  id: "unique-id",
  name: "Template Name",
  description: "Brief description",
  category: "coding", // coding, writing, analysis, general
  platform: "claude",  // chatgpt, claude, replit
  placeholders: ["key1", "key2"]
}
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Credits

Created by **Yaris Akbar**

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Made with care using Replit Agent**
