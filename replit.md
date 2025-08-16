# Overview

This is an OT (Operational Technology) Asset Inventory application designed to help organizations comply with CISA guidelines for cybersecurity. The application provides a comprehensive platform for managing industrial assets, conducting criticality assessments, building network taxonomies, and following a structured 6-step process for OT security implementation. It features a modern web interface for asset registration, taxonomy management, compliance tracking, and reporting capabilities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript running on Vite for fast development
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing

## Backend Architecture
- **Runtime**: Node.js with Express.js REST API server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints following resource-based URL patterns
- **Error Handling**: Centralized error middleware with structured error responses
- **Request Logging**: Custom middleware for API request/response logging
- **Development**: Hot module replacement with Vite middleware integration

## Database Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless hosting
- **Schema Management**: Schema-first approach with migrations stored in `/migrations`
- **Validation**: Zod schemas for runtime type validation shared between client and server

## Data Models
The application manages several core entities:
- **Assets**: Industrial equipment with metadata (IP addresses, protocols, criticality levels)
- **Taxonomy Zones**: Security zone classifications for network segmentation
- **Taxonomy Conduits**: Secure communication channels between zones
- **Asset Zone Assignments**: Many-to-many relationships between assets and zones
- **Process Steps**: CISA 6-step methodology tracking
- **Activities**: Audit trail for system changes

## Authentication & Security
- **Session Management**: PostgreSQL-based session storage using connect-pg-simple
- **CORS**: Configured for cross-origin requests in development
- **Input Validation**: Zod schemas prevent malformed data at API boundaries
- **SQL Injection Prevention**: Drizzle ORM provides parameterized queries

## Development Workflow
- **Build System**: Vite for frontend bundling, esbuild for backend compilation
- **Type Safety**: Shared TypeScript types between frontend and backend
- **Hot Reload**: Development server with automatic reload for both client and server
- **Path Aliases**: Configured import aliases for cleaner module resolution

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Connection**: Uses `@neondatabase/serverless` driver for optimal performance

## UI Component Libraries
- **Radix UI**: Headless UI primitives for accessibility and keyboard navigation
- **Lucide React**: Icon library providing consistent iconography
- **Embla Carousel**: Touch-friendly carousel component for data presentation

## Development Tools
- **Replit Integration**: Custom Vite plugins for Replit development environment
- **Runtime Error Overlay**: Development error handling with visual feedback
- **Cartographer**: Code mapping and navigation assistance in Replit

## Frontend State Management
- **TanStack Query**: Server state caching, synchronization, and background updates
- **React Hook Form**: Form state management with optimized re-renders
- **Zod**: Runtime schema validation for forms and API responses

## Styling & Design
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Class Variance Authority**: Type-safe component variant management
- **Google Fonts**: Custom font loading for Inter typography