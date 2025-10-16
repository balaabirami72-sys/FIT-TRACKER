# FitTrack - Personal Fitness Tracker

## Overview

FitTrack is a web-based fitness tracking application that allows users to log workouts, monitor calorie intake and water consumption, set fitness goals, and view progress reports. The application provides a motivating, performance-focused experience inspired by premium fitness applications like Apple Fitness, Strava, and MyFitnessPal.

The system tracks daily exercises (including duration and calories burned), daily activities (calorie intake and water consumption), and allows users to set and monitor fitness goals. It includes a dashboard for at-a-glance metrics, workout logging capabilities, comprehensive reporting with charts, and goal management features.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management with automatic caching and refetching

**UI Component System:**
- Shadcn UI component library with Radix UI primitives for accessible, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Class Variance Authority (CVA) for managing component variants
- Custom theme system supporting light/dark modes with CSS variables

**Design System:**
- Typography: Inter for body text, JetBrains Mono for metrics and numbers
- Color palette optimized for fitness tracking with accent colors for different metrics (calories burned, water intake, calorie intake)
- Performance-focused visual language emphasizing data clarity and achievement

**State Management:**
- React Query for API data fetching, caching, and synchronization
- React Hook Form with Zod for form state and validation
- React Context for theme management

**Data Visualization:**
- Recharts library for displaying fitness data in charts (bar charts, composed charts)
- Custom chart components for weekly/monthly progress tracking

### Backend Architecture

**Server Framework:**
- Express.js server with TypeScript
- REST API architecture with JSON request/response format
- Middleware for logging, error handling, and request parsing

**API Design:**
- RESTful endpoints organized by resource type (exercises, activities, goals)
- Consistent error handling with appropriate HTTP status codes
- Request validation using Zod schemas derived from database models

**Data Layer:**
- In-memory storage implementation (MemStorage) with Map-based data structures
- Interface-based storage abstraction (IStorage) allowing for easy migration to persistent databases
- UUID-based unique identifiers for all entities

**Development Environment:**
- Vite middleware mode for seamless frontend/backend integration during development
- Custom logging system for API request tracking
- Hot module replacement for rapid development

### Data Models

**Exercise Model:**
- Tracks individual workout sessions with name, duration (minutes), calories burned, and date
- Validated to ensure minimum values for duration and calories

**Daily Activity Model:**
- Aggregates daily nutrition and hydration data (calories intake, water intake in ml)
- Unique constraint on date to ensure one record per day
- Supports create-or-update pattern for daily data entry

**Goal Model:**
- Stores user fitness targets (target calories, target water intake in ml)
- Single goal record per user (create-or-update pattern)
- Provides baseline for progress tracking and visualization

### External Dependencies

**Database (Planned):**
- Drizzle ORM configured for PostgreSQL with schema definitions
- Neon Database serverless driver (@neondatabase/serverless) included in dependencies
- Current implementation uses in-memory storage; PostgreSQL integration prepared but not yet active
- Migration system configured via Drizzle Kit

**UI Component Libraries:**
- Radix UI primitives for 20+ accessible component patterns (dialogs, dropdowns, popovers, etc.)
- Shadcn UI configuration for component styling and customization
- Lucide React for icon components

**Form & Validation:**
- React Hook Form for performant form state management
- Zod for runtime type validation and schema definition
- @hookform/resolvers for integrating Zod with React Hook Form

**Utility Libraries:**
- date-fns for date manipulation and formatting
- clsx and tailwind-merge for conditional className composition
- cmdk for command palette functionality

**Development Tools:**
- TypeScript for static type checking across frontend and backend
- ESBuild for production builds
- tsx for TypeScript execution in development
- Replit-specific plugins for development environment integration