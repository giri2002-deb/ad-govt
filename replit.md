# Overview

This is a full-stack KCC (Kisan Credit Card) Data Management System built with React, Express.js, Drizzle ORM, and PostgreSQL. The application manages agricultural loan data including gold records, animal records, crop information, KCC applications, and user management for a financial institution or agricultural department.

The system provides a comprehensive dashboard for monitoring and managing various types of agricultural credit data with features for data entry, searching, filtering, reporting, and backup/restore functionality.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Radix UI primitives with Tailwind CSS for styling, following the shadcn/ui design system
- **State Management**: TanStack Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Component Structure**: Modular component architecture with separate directories for UI components, forms, layout, and tables

## Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **API Design**: RESTful endpoints with proper HTTP status codes and error handling
- **Middleware**: CORS, body parsing, and custom logging middleware for request monitoring
- **Development**: Hot reload with Vite integration for seamless development experience

## Data Storage Solutions
- **Primary Database**: PostgreSQL with Neon Database as the serverless provider
- **ORM**: Drizzle Kit for schema management and migrations
- **Schema Design**: Separate tables for gold records, animal records, crop data, KCC applications, users, and backups
- **Data Validation**: Zod schemas shared between frontend and backend for consistent validation

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store using connect-pg-simple
- **No Authentication System**: The current implementation appears to be designed for internal use without user authentication (sessions configured but no auth flows implemented)

## Key Data Models
- **Gold Records**: Jewelry, coins, and bars with weight, purity, and valuation tracking
- **Animal Records**: Livestock data with health status, vaccination records, and ownership
- **Crop Records**: Agricultural crop information with season, area, yield, and farmer details
- **KCC Applications**: Loan applications with farmer information, collateral, and approval status
- **User Management**: Farmer/applicant profiles with loan type classification
- **Backup System**: Database backup and restore functionality

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL provider for production database hosting
- **Drizzle ORM**: Type-safe ORM with PostgreSQL dialect for database operations

## UI and Styling
- **Radix UI**: Headless UI primitives for accessible component foundations
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Icon library for consistent iconography throughout the application

## Development Tools
- **Vite**: Fast build tool and development server with HMR support
- **TypeScript**: Static type checking across the entire application stack
- **ESLint/Prettier**: Code quality and formatting tools (configured but not visible in package.json)

## Runtime Dependencies
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Schema validation library for runtime type safety
- **Wouter**: Lightweight routing library for single-page application navigation

## Potential Future Integrations
- **File Storage**: May require cloud storage (AWS S3, Cloudinary) for document and image uploads
- **SMS/Email Services**: For notifications and communication with farmers
- **Payment Gateways**: For loan disbursement and repayment processing
- **Government APIs**: For Aadhaar verification and other compliance requirements