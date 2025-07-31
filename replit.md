# BizTapID Digital Business Card Platform

## Overview

BizTapID is a modern, NFC-enabled digital business card and virtual profile platform designed for business owners, freelancers, and consultants. The platform allows users to create customizable digital profiles that can be shared via NFC cards, QR codes, or direct links, eliminating the need for traditional paper business cards. The application features a sales-focused marketing website with lead capture functionality, built using React and Express with a PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application uses **React 18** with **TypeScript** for type safety and modern development practices. The routing is handled by **Wouter**, a lightweight client-side router. The UI is built with **shadcn/ui** components using **Radix UI** primitives and styled with **TailwindCSS** for responsive design. The application follows a component-based architecture with reusable UI components and feature-specific page components.

### Backend Architecture
The server uses **Express.js** with TypeScript in ESM format. The architecture follows a simple REST API pattern with modular route handling. The application implements a storage abstraction layer through an `IStorage` interface, currently using in-memory storage for development but designed to easily switch to database storage. The server handles lead capture through a dedicated API endpoint and includes proper error handling and request logging middleware.

### Build System and Development Tools
The project uses **Vite** as the build tool and development server, providing fast HMR (Hot Module Replacement) and optimized production builds. The application is configured for both development and production environments with ESBuild for server bundling. TypeScript compilation is handled through Vite for the client and ESBuild for the server.

### State Management and Data Fetching
Client-side state management uses **TanStack Query (React Query)** for server state management, caching, and data synchronization. Form handling is implemented with **React Hook Form** and **Zod** for validation. The application includes a custom API request utility with proper error handling and TypeScript integration.

### Database Layer
The application is configured to use **PostgreSQL** with **Drizzle ORM** for type-safe database operations. The schema defines users and leads tables with proper validation through Drizzle-Zod integration. The database configuration supports connection via environment variables and includes migration support through Drizzle Kit.

### Styling and Design System
The UI implements a comprehensive design system using **TailwindCSS** with CSS custom properties for theming. The design follows a modern startup aesthetic with the Inter font family, glass morphism effects, and gradient animations. The color scheme uses a primary color of `rgb(79, 70, 229)` with accent colors and supports both light and dark themes.

### Component Architecture
The application follows a modular component structure with:
- **UI Components**: Reusable design system components in `/components/ui/`
- **Feature Components**: Business logic components like contact forms and pricing sections
- **Page Components**: Route-level components for different application pages
- **Shared Components**: Common components like headers and footers

### Form Handling and Validation
Form management uses React Hook Form with Zod schema validation. The lead capture form includes fields for name, email, company, phone, message, and source tracking. Form submissions are handled through React Query mutations with proper error handling and user feedback via toast notifications.

## External Dependencies

### Database and Storage
- **Neon Database**: Serverless PostgreSQL database service (`@neondatabase/serverless`)
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect
- **Drizzle Kit**: Database migration and schema management tool

### UI and Styling Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives for React
- **TailwindCSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library providing consistent iconography
- **Class Variance Authority**: Library for creating variant-based component APIs

### Form and Validation
- **React Hook Form**: Performant forms library with minimal re-renders
- **Zod**: TypeScript-first schema validation library
- **@hookform/resolvers**: Validation resolvers for React Hook Form

### State Management and Data Fetching
- **TanStack Query**: Powerful data synchronization for React applications
- **Date-fns**: Modern JavaScript date utility library

### Development and Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking for JavaScript
- **ESBuild**: Extremely fast JavaScript bundler
- **PostCSS**: CSS processing tool with Autoprefixer plugin

### Additional Libraries
- **Wouter**: Minimalist routing library for React
- **CLSX**: Utility for constructing className strings conditionally
- **Embla Carousel**: Lightweight carousel library for React
- **CMDK**: Command menu component for React applications

The application is designed to scale from the current lead capture functionality to a full digital business card platform with user authentication, profile management, and NFC card integration capabilities.