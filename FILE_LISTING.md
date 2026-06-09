# SafeVision AI Project - Complete File Listing

## Project Overview
This document lists all files in the SafeVision AI project for manual copying purposes.

## Root Directory Files

### Configuration Files
- **package.json** - Project dependencies, scripts, and metadata
- **next.config.ts** - Next.js configuration
- **tailwind.config.ts** - Tailwind CSS configuration
- **vercel.json** - Vercel deployment configuration (Hobby Plan compatible)
- **tsconfig.json** - TypeScript configuration
- **postcss.config.mjs** - PostCSS configuration
- **components.json** - shadcn/ui component configuration

### Database Configuration
- **prisma/schema.prisma** - Database schema definition

### Documentation
- **README.md** - Project documentation and setup instructions
- **DEPLOYMENT.md** - Deployment guide

### Static Assets
- **public/logo.svg** - Application logo
- **public/robots.txt** - Robots.txt file

## Source Code Structure (`src/`)

### Application Pages (`src/app/`)
- **page.tsx** - Main dashboard interface
- **layout.tsx** - Root layout component
- **globals.css** - Global CSS styles
- **api/** - API route handlers
  - **route.ts** - Main API endpoint
  - **dashboard/route.ts** - Dashboard API
  - **reports/route.ts** - Reports API
  - **workers/route.ts** - Workers API
  - **monitoring/route.ts** - Monitoring API
  - **violations/route.ts** - Violations API
  - **alerts/route.ts** - Alerts API

### Page Components (`src/app/`)
- **reports/page.tsx** - Reports page component
- **workers/page.tsx** - Workers page component
- **monitoring/page.tsx** - Monitoring page component
- **violations/page.tsx** - Violations page component
- **alerts/page.tsx** - Alerts page component
- **settings/page.tsx** - Settings page component

### UI Components (`src/components/`)
- **layout.tsx** - Layout component
- **ui/** - shadcn/ui component library
  - **accordion.tsx** - Accordion component
  - **alert.tsx** - Alert component
  - **alert-dialog.tsx** - Alert dialog component
  - **aspect-ratio.tsx** - Aspect ratio component
  - **avatar.tsx** - Avatar component
  - **badge.tsx** - Badge component
  - **breadcrumb.tsx** - Breadcrumb component
  - **button.tsx** - Button component
  - **calendar.tsx** - Calendar component
  - **card.tsx** - Card component
  - **carousel.tsx** - Carousel component
  - **chart.tsx** - Chart component
  - **checkbox.tsx** - Checkbox component
  - **collapsible.tsx** - Collapsible component
  - **command.tsx** - Command component
  - **context-menu.tsx** - Context menu component
  - **dialog.tsx** - Dialog component
  - **drawer.tsx** - Drawer component
  - **dropdown-menu.tsx** - Dropdown menu component
  - **form.tsx** - Form component
  - **hover-card.tsx** - Hover card component
  - **input.tsx** - Input component
  - **input-otp.tsx** - OTP input component
  - **label.tsx** - Label component
  - **menubar.tsx** - Menubar component
  - **navigation-menu.tsx** - Navigation menu component
  - **pagination.tsx** - Pagination component
  - **popover.tsx** - Popover component
  - **progress.tsx** - Progress component
  - **radio-group.tsx** - Radio group component
  - **resizable.tsx** - Resizable component
  - **scroll-area.tsx** - Scroll area component
  - **select.tsx** - Select component
  - **separator.tsx** - Separator component
  - **sheet.tsx** - Sheet component
  - **skeleton.tsx** - Skeleton component
  - **slider.tsx** - Slider component
  - **sonner.tsx** - Sonner toast component
  - **switch.tsx** - Switch component
  - **tabs.tsx** - Tabs component
  - **table.tsx** - Table component
  - **textarea.tsx** - Textarea component
  - **toast.tsx** - Toast component
  - **toggle.tsx** - Toggle component
  - **toggle-group.tsx** - Toggle group component
  - **tooltip.tsx** - Tooltip component

### Custom Hooks (`src/hooks/`)
- **use-websocket.ts** - WebSocket hook for real-time communication
- **use-mobile.ts** - Mobile detection hook
- **use-mock-websocket.ts** - Mock WebSocket for development
- **use-toast.ts** - Toast notification hook

### Utility Functions (`src/lib/`)
- **utils.ts** - Utility functions
- **db.ts** - Database connection and utilities

## Mini Services

### WebSocket Service (`mini-services/websocket-service/`)
- **index.ts** - WebSocket service entry point
- **package.json** - Service dependencies
- **simple-server.ts** - Simple WebSocket server implementation
- **bun.lock** - Lock file

## Archive Files Available

For easier transfer, the following archive files are available:
- **safevision-ai-project.zip** - ZIP archive (113KB)
- **safevision-ai-project.tar.gz** - TAR.GZ archive (67KB)

## Copy Priority Guide

### High Priority (Core Functionality)
1. Root configuration files: `package.json`, `next.config.ts`, `tailwind.config.ts`
2. Database schema: `prisma/schema.prisma`
3. Main application: `src/app/page.tsx`, `src/app/layout.tsx`
4. API routes: `src/app/api/` directory
5. UI components: `src/components/` directory

### Medium Priority (Features)
1. Page components: `src/app/reports/`, `src/app/workers/`, etc.
2. Custom hooks: `src/hooks/`
3. Utilities: `src/lib/`

### Low Priority (Optional)
1. Static assets: `public/` directory
2. Documentation files
3. Mini services (if needed)

## File Size Summary
- Total project size: ~113KB (ZIP)
- Source code files: ~200+ files
- UI components: 35+ shadcn/ui components
- API endpoints: 7 main routes
- Page components: 6 main pages

## Quick Start Files
If you need to copy only the essential files for a quick start:
1. `package.json`
2. `next.config.ts`
3. `tailwind.config.ts`
4. `prisma/schema.prisma`
5. `src/app/page.tsx`
6. `src/app/layout.tsx`
7. `src/app/api/route.ts`
8. `src/components/layout.tsx`
9. `src/lib/db.ts`
10. `src/lib/utils.ts`