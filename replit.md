# Al-Nasser Car Sales & Export

## Overview

Al-Nasser Car Sales & Export is a full-stack automotive marketplace specializing in global vehicle exports. The application enables customers to browse premium cars from various brands (BMW, Mercedes-Benz, Toyota, Nissan, Hyundai, Audi), while administrators can manage inventory and customer inquiries. The platform emphasizes a premium automotive aesthetic with support for dark/light themes and responsive design across all devices.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**Routing**: Wouter for client-side routing with the following main routes:
- Public routes: Home, Cars (with filtering/search), Car Details, About, Contact
- Authentication routes: Login, Signup
- Protected routes: Profile (user), Admin Dashboard (admin only)

**State Management**: 
- TanStack React Query for server state and data fetching
- React Context API for authentication state and theme management
- Local Storage for JWT token persistence and theme preferences

**UI Framework**: 
- Shadcn/ui components built on Radix UI primitives
- Tailwind CSS with custom design system following the "new-york" style
- Custom CSS variables for theming (light/dark mode)
- Typography system using Inter/Poppins (headings), Work Sans/Open Sans (body), and Playfair Display (accents)

**Form Handling**: React Hook Form with Zod validation for type-safe form schemas

### Backend Architecture

**Runtime**: Node.js with Express.js

**API Design**: RESTful API with the following endpoints:
- `/api/auth/signup` - User registration
- `/api/auth/login` - User authentication
- `/api/cars` - CRUD operations for vehicle inventory
- `/api/contact` - Contact form submissions
- `/api/contacts` - Admin-only contact message retrieval

**Authentication**: 
- JWT-based authentication using jsonwebtoken
- Password hashing with bcryptjs
- Token stored in localStorage on client, sent via Authorization header
- Middleware for route protection (authenticateToken, requireAdmin)

**Data Storage**: 
- In-memory storage implementation (MemStorage class) for development
- Database schema defined using Drizzle ORM with PostgreSQL dialect
- Schema includes users, cars, and contacts tables
- Seeded with sample data (admin account, demo vehicles)

### Data Models

**Users**:
- Fields: id, name, email, password (hashed), role (user/admin), createdAt
- Roles: "user" for customers, "admin" for inventory management

**Cars**:
- Fields: id, brand, model, year, condition, price, mileage, transmission, fuelType, color, image, images[], description, features[], exportReady, inStock, createdAt
- Support for multiple images and feature lists

**Contacts**:
- Fields: id, name, email, phone, subject, message, createdAt
- Captures customer inquiries

### Design System

**Color Scheme**:
- Neutral base colors with primary blue accent (HSL 218, 85%, 32%)
- Support for light and dark modes via CSS custom properties
- Semantic color tokens for backgrounds, borders, and text

**Component Patterns**:
- Consistent spacing using Tailwind's scale (2, 4, 6, 8, 12, 16, 20, 24)
- Elevation system using hover/active states with background overlays
- Border radius system (sm: 3px, md: 6px, lg: 9px)
- Maximum content width of 1280px (7xl container)

**Responsive Strategy**:
- Mobile-first approach with breakpoints at 768px (tablet) and standard desktop sizes
- Collapsible mobile navigation menu
- Adaptive typography and spacing for different screen sizes

## External Dependencies

### Core Framework Dependencies

**React Ecosystem**:
- React 18+ with TypeScript
- Wouter for lightweight routing
- TanStack React Query for data fetching and caching

**Backend Stack**:
- Express.js for REST API
- Drizzle ORM with @neondatabase/serverless for PostgreSQL
- bcryptjs for password hashing
- jsonwebtoken for JWT authentication

**UI Component Library**:
- Radix UI primitives for accessible components
- Tailwind CSS for styling
- class-variance-authority and clsx for dynamic class composition
- Lucide React for icons

**Form Management**:
- React Hook Form for form state
- @hookform/resolvers with Zod for validation
- drizzle-zod for schema-to-validation integration

### Development Tools

**Build System**:
- Vite for fast development and optimized production builds
- esbuild for server-side bundling
- PostCSS with Autoprefixer

**Type Safety**:
- TypeScript with strict mode enabled
- Shared types between client and server via @shared imports

### Database

**Provider**: Configured for PostgreSQL via Neon Database (@neondatabase/serverless)

**ORM**: Drizzle ORM with Drizzle Kit for migrations

**Connection**: Environment variable `DATABASE_URL` required for database connection

### Asset Management

Static assets stored in `attached_assets/` directory with Vite alias `@assets` for imports