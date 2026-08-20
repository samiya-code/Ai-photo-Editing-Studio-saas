# Lumina AI Photo Studio - SaaS Architecture & State Guide

## Project Overview
Lumina AI Photo Studio is a full-featured AI photo and fashion editing SaaS platform with InsForge backend integration. It provides high-precision AI skin and face analysis, editorial cosmetics retouching, runway virtual fashion try-ons, haircut & beard grooming, and 8K studio neural relighting.

---

## Technical Stack
- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Icons**: `lucide-react`
- **Animations**: `motion`
- **Backend & Database**: InsForge BaaS (`@insforge/sdk` client, `users` table sync, local persistent fallback)
- **State Management**: React Context (`/src/context/AuthContext.tsx`)

---

## Directory & Component Map

### 1. Context & Backend
- `/src/types.ts`: Global TypeScript interfaces for `UserProfile`, `AITool`, `ProjectItem`, `StudioTemplate`, `AIToolCategory`.
- `/src/lib/insforge.ts`: InsForge client integration, `insforgeSignIn`, `insforgeSignUp`, `insforgeGoogleSignIn`, `insforgeSignOut`, credits deduction, and local storage fallback synchronization.
- `/src/context/AuthContext.tsx`: App-wide Auth provider managing user session, credit balance, active views (`landing`, `dashboard`, `projects`, `templates`, `billing`), active category filters, and active AI tool workspaces.

### 2. Landing Screen (`/src/components/landing/`)
- `LandingNavbar.tsx`: Sticky navigation header with logo, section anchor links, "Sign In", "Get Started Free" buttons, and dynamic "Studio" button + user avatar + credits badge when signed in.
- `HeroSection.tsx`: High-impact headline ("AI Photo Editing Redefined For You"), CTA buttons, version badge, and interactive before/after split slider showcasing beauty/fashion transformations with floating metrics.
- `InteractiveCompareSlider.tsx` (in `/src/components/common/`): Draggable split slider with live touch & mouse controls for comparing raw camera photos vs. AI neural outputs.
- `ToolsGridSection.tsx`: Categorized showcase grid of all 6 AI tools with credit cost indicators and direct studio launch buttons.
- `BeforeAfterGallerySection.tsx`: Interactive tabs (Skin & Face Analysis, Beauty, Fashion, Hair & Beard) with real-time comparison slider and dermatological/neural scorecards.
- `FeaturesSection.tsx`: 6 core capability cards (Facial topology scan, virtual wardrobe, strand hair simulation, 3D relighting, 8K upscale, InsForge cloud sync).
- `HowItWorksSection.tsx`: 3-step workflow (Upload -> Select AI Tool & Adjust -> Export in 4K HDR).
- `PricingSection.tsx`: Starter (Free), Studio Pro, and Agency plans with monthly/yearly billing toggle.
- `LandingFooter.tsx`: Clean footer with brand links, status, and social icons.

### 3. Authentication (`/src/components/auth/`)
- `AuthModal.tsx`: Glassmorphism modal for Sign In and Sign Up with email/password and Google authentication. Automatically syncs new user data to InsForge's `users` table and grants 50 initial complimentary credits. Updates navigation to "Studio" upon authentication.

### 4. Dashboard & Studio Layout (`/src/components/dashboard/`)
- `DashboardLayout.tsx`: Responsive shell wrapping Sidebar, TopNavbar, and dynamic views.
- `Sidebar.tsx`:
  - Header with app logo & name ("Lumina Studio").
  - Navigation options: "Dashboard".
  - AI Tools list by category:
    1. AI Skin & Face Analysis
    2. Beauty
    3. Fashion
    4. Hair and Beard
    5. AI Extras
  - Studio library: "My Projects", "Templates", "Billings & Credits".
  - Bottom: Remaining credits meter with progress bar and user profile card (name, avatar, role, sign-out).
- `TopNavbar.tsx`: Global search bar for AI tools and projects, "New Studio Project" button, notification tray, credits pill, and user profile avatar with dropdown menu.
- `DashboardPage.tsx`:
  - **Full-width top banner**: Left text ("AI photo editing redefined for you") + Right visual studio image showcase.
  - **AI Tools Grid**: Max 6 tools in a 3-per-row grid layout. Card layout has **image on left** and **tool name + 2-line description on right** with credits cost and open action.
  - **Recent Projects section**: Grid of recent user creations with before/after comparisons, resolution badges, and export actions.
- `AIToolWorkspaceModal.tsx`: Interactive AI photo editor that opens when selecting any tool. Allows uploading a custom photo or selecting presets, adjusting tool sliders (Smoothness, Symmetry, Hair Cut, Lighting, etc.), running the AI transform (deducts credits), comparing before/after in real-time, saving to projects, and downloading 4K masters.
- `MyProjectsView.tsx`: Full gallery view of saved projects with before/after comparison modal and download options.
- `TemplatesView.tsx`: Curated prompt and lighting templates with match popularity scores.
- `BillingView.tsx`: Credit balance overview, credit top-up packs, and active tier details.

---

## InsForge Synchronization Details
- **Project API Base**: `https://pjwbv9un.us-east.insforge.app`
- **Users Table**: Syncs `id`, `email`, `name`, `avatar_url`, `credits`, `plan`, `created_at`.
- **Default Credits**: 50 complimentary credits upon initial registration.
