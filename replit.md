# 점심 메뉴 추천 서비스 (Lunch Menu Recommendation Service)

## Overview

A Korean lunch menu recommendation service that provides random meal suggestions across different cuisine categories (한식, 중식, 일식, 양식, 분식, 카페). The application features a skeuomorphic design system with dark/light mode support, built as a full-stack TypeScript application with React frontend and Express backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React 18 with TypeScript
- **Routing:** Wouter (lightweight client-side routing)
- **State Management:** TanStack React Query v5 for server state
- **UI Framework:** Shadcn/ui components with Radix UI primitives
- **Styling:** Tailwind CSS with custom skeuomorphic design tokens
- **Build Tool:** Vite

**Design System:**
- Implements skeuomorphic design principles with depth, shadows, and material textures
- Custom CSS variables for theme management (light/dark modes)
- Korean-optimized typography using Pretendard font
- Multi-layered shadows and gradients for realistic 3D effects
- Category-specific color coding (green for Korean, red for Chinese, etc.)

**Component Architecture:**
- Comprehensive Shadcn/ui component library (accordion, alert, button, card, dialog, etc.)
- Custom ThemeProvider for dark/light mode state management with localStorage persistence
- ThemeToggle component with skeuomorphic switch design
- Path aliases configured: `@/` for client components, `@shared/` for shared types

### Backend Architecture

**Technology Stack:**
- **Runtime:** Node.js with TypeScript (ES Modules)
- **Framework:** Express.js
- **Database ORM:** Drizzle ORM
- **Validation:** Zod schemas
- **Session Management:** PostgreSQL-based sessions (connect-pg-simple)

**Server Structure:**
- **Development Mode:** Vite middleware integration with HMR support
- **Production Mode:** Serves pre-built static assets from dist/public
- Dual entry points (index-dev.ts for development, index-prod.ts for production)

**API Endpoints:**
- `GET /api/history` - Retrieves recommendation history
- `POST /api/recommend` - Returns random menu item, optionally filtered by category

**Data Storage Strategy:**
- In-memory storage implementation (MemStorage class) for development/testing
- Interface-based storage design (IStorage) allows easy swapping to database implementation
- Pre-populated with 30+ Korean, Chinese, Japanese, Western, and cafe menu items

### Database Schema

**Tables (defined in shared/schema.ts):**

1. **menu_items**
   - id (varchar, UUID primary key)
   - name (text, menu item name in Korean)
   - category (text, cuisine category)
   - description (text, optional description)

2. **recommendation_history**
   - id (varchar, UUID primary key)
   - menuName (text, recommended menu name)
   - category (text, cuisine category)
   - recommendedAt (timestamp, auto-generated)

**Schema Design:**
- Uses Drizzle ORM with PostgreSQL dialect
- UUID generation via `gen_random_uuid()`
- Zod schemas derived from Drizzle tables for runtime validation
- Type-safe schema exports with TypeScript inference

### External Dependencies

**UI Component Libraries:**
- **Radix UI:** Headless component primitives (accordion, alert-dialog, avatar, checkbox, collapsible, context-menu, dialog, dropdown-menu, hover-card, label, menubar, navigation-menu, popover, progress, radio-group, scroll-area, select, separator, slider, switch, tabs, toast, toggle, tooltip)
- **Shadcn/ui:** Pre-styled component system built on Radix UI
- **Embla Carousel:** Touch-friendly carousel implementation

**Data & Forms:**
- **React Hook Form:** Form state management
- **@hookform/resolvers:** Zod schema integration for form validation
- **TanStack React Query:** Server state synchronization and caching
- **date-fns:** Date formatting and manipulation

**Styling & Icons:**
- **Tailwind CSS:** Utility-first CSS framework
- **class-variance-authority:** Component variant management
- **clsx & tailwind-merge:** Conditional className utilities
- **Lucide React:** Icon library

**Database & Backend:**
- **@neondatabase/serverless:** PostgreSQL serverless driver
- **Drizzle ORM:** Type-safe database toolkit
- **drizzle-zod:** Schema-to-Zod validator generator
- **connect-pg-simple:** PostgreSQL session store for Express

**Development Tools:**
- **Vite:** Build tool and dev server
- **tsx:** TypeScript execution for Node.js
- **esbuild:** Production bundling for server code
- **@replit plugins:** Development tooling (runtime error overlay, cartographer, dev banner)

**Font CDN:**
- Pretendard font hosted on jsdelivr CDN for Korean typography optimization