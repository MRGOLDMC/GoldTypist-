# Overview

This is a typing test web application called "Gold Typist" built with React and TypeScript. The application presents users with random sentences to type and measures their typing performance including words per minute (WPM), accuracy, and time taken. It features a dark theme design with yellow/gold accents and provides detailed results with performance ratings.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The application uses a modern React setup with TypeScript and Vite as the build tool. The frontend follows a component-based architecture with:

- **UI Framework**: React 18 with functional components and hooks
- **Styling**: Tailwind CSS with a custom dark theme configuration and shadcn/ui component library
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React hooks (useState, useEffect, useCallback) for local state
- **Data Fetching**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
The backend is built with Express.js and TypeScript, following a modular structure:

- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API with routes prefixed under `/api`
- **Storage Interface**: Abstracted storage layer with memory-based implementation
- **Database Integration**: Drizzle ORM configured for PostgreSQL
- **Development Setup**: Vite integration for hot module replacement in development

## Data Storage Solutions
The application uses a dual approach for data persistence:

- **Production Database**: PostgreSQL with Neon Database serverless configuration
- **Development Storage**: In-memory storage implementation for rapid development
- **ORM**: Drizzle ORM with type-safe database operations
- **Schema**: Centralized schema definitions in TypeScript with Zod validation

## Authentication and Authorization
Basic user authentication structure is prepared with:

- **User Schema**: Username/password based authentication ready
- **Session Management**: PostgreSQL session storage configured
- **Storage Interface**: User CRUD operations abstracted for easy implementation

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection for Neon
- **drizzle-orm**: Type-safe database ORM for PostgreSQL operations
- **express**: Web application framework for the backend API
- **react**: Frontend UI library for building user interfaces
- **vite**: Fast build tool and development server

### UI and Styling
- **@radix-ui/***: Headless UI primitives for accessible components
- **tailwindcss**: Utility-first CSS framework for styling
- **class-variance-authority**: Utility for managing component variants
- **clsx**: Utility for conditional CSS class names

### Development and Tooling
- **typescript**: Static type checking for JavaScript
- **@tanstack/react-query**: Server state management and data fetching
- **wouter**: Lightweight routing library for React
- **react-hook-form**: Form handling with validation
- **zod**: Schema validation library

### Database and Storage
- **connect-pg-simple**: PostgreSQL session store for Express
- **drizzle-kit**: Database migrations and schema management tools

The application is structured as a full-stack TypeScript project with shared types and utilities, enabling type safety across the entire codebase while maintaining clean separation between frontend and backend concerns.