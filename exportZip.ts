/// <reference types="vite/client" />
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

// Automatically bundle all source files in the project into a downloadable zip
export async function downloadProjectZip() {
  const zip = new JSZip();

  // Glob all source files using Vite's raw import
  const rawFiles = (import.meta as any).glob(
    [
      '/src/**/*',
      '/index.html',
      '/package.json',
      '/tsconfig.json',
      '/vite.config.ts',
      '/metadata.json',
      '/.env.example',
      '/.gitignore',
      '/AGENTS.md',
    ],
    { query: '?raw', import: 'default', eager: true }
  );

  for (const [filePath, content] of Object.entries(rawFiles)) {
    // Clean up leading slash
    const relativePath = filePath.startsWith('/') ? filePath.slice(1) : filePath;
    zip.file(relativePath, content as string);
  }

  // Add a GitHub ready README.md
  zip.file(
    'README.md',
    `# Lumina AI Photo Studio - SaaS Platform

A modern AI photo editing, fashion virtual try-on, and beauty retouching SaaS application built with React, TypeScript, Tailwind CSS, and InsForge BaaS integration.

## ✨ Features
- 🌟 **Pink Luxury Editorial Theme**: High-contrast, refined UI with responsive layout.
- 🔍 **AI Skin & Face Diagnostics**: High-precision dermatological scoring and texture enhancement.
- 💄 **Beauty & Cosmetics Retouch**: Micro-pore preservation with catchlight calibration.
- 👗 **Virtual Fashion & Runway Try-On**: Fabric dynamics and photorealistic garment swaps.
- ✂️ **Hairstyle & Beard Sculpting**: Strand-level grooming and barber fade simulation.
- 💡 **Studio Neural Relighting**: 3-point cinematic softbox lighting.
- ⚡ **InsForge BaaS Integration**: User authentication, credits deduction, and cloud project sync.
- 🎚️ **Interactive Before/After Split Sliders**: Real-time drag comparison for all models.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or bun

### Installation
\`\`\`bash
# Install dependencies
npm install

# Run local development server
npm run dev
\`\`\`

### Build for Production
\`\`\`bash
npm run build
\`\`\`

## 📦 Push to GitHub

\`\`\`bash
git init
git add .
git commit -m "Initial commit of Lumina AI Photo Studio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
\`\`\`
`
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, 'lumina-ai-photo-studio.zip');
}
