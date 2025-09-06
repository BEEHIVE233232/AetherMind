# Progressive AI NPC System

## Overview

This project is a 3D interactive game built with React Three Fiber that features a Progressive AI NPC System. The system demonstrates different levels of NPC intelligence, from basic recognition to complex adaptive behaviors with emotional memory and dynamic quest generation. Players can explore a 3D environment, interact with NPCs of varying intelligence levels, and observe how these AI entities evolve their behaviors based on player actions.

The game serves as a showcase for advanced NPC AI concepts, including behavior trees, memory systems, personality traits, and progressive intelligence scaling. It provides both an engaging gameplay experience and a developer interface for monitoring and configuring NPC intelligence parameters.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client uses React 18 with TypeScript and is built on React Three Fiber for 3D rendering. The application follows a component-based architecture with:

- **3D Scene Management**: React Three Fiber handles WebGL rendering with Three.js integration
- **State Management**: Zustand stores manage game state, audio controls, and NPC system data
- **UI Components**: Radix UI primitives provide accessible interface elements with Tailwind CSS styling
- **Keyboard Controls**: React Three Drei's KeyboardControls handle player movement and interactions

### Backend Architecture
The server uses Express.js with TypeScript in ESM format. Key architectural decisions include:

- **Minimal API Surface**: Currently configured for future expansion with placeholder routes
- **Memory-based Storage**: Implements an in-memory storage interface that can be swapped for database integration
- **Development-focused Setup**: Vite integration for hot reloading in development
- **Type-safe Schema**: Shared TypeScript types between client and server

### AI System Architecture
The Progressive AI NPC System implements sophisticated behavioral patterns:

- **Behavior Trees**: Node-based decision making for complex NPC actions
- **Memory Systems**: Tiered memory storage based on intelligence levels (10-1000 memory slots)
- **Intelligence Scaling**: 10 progressive levels from basic recognition to adaptive learning
- **Personality Framework**: Multiple personality types affecting conversation and quest generation
- **Quest Generation**: Dynamic quest creation based on player history and NPC personality

### Data Storage Design
The application uses a hybrid storage approach:

- **Database Schema**: Drizzle ORM with PostgreSQL dialect for production data
- **Development Storage**: In-memory storage for rapid prototyping
- **Shared Types**: Common interfaces between storage implementations

### 3D Rendering System
React Three Fiber provides the rendering foundation with:

- **Performance Optimization**: Suspense boundaries for progressive loading
- **Shader Support**: GLSL integration for advanced visual effects
- **Asset Management**: Support for 3D models (GLTF/GLB) and audio files
- **Camera Control**: Fixed camera with player-relative positioning

## External Dependencies

### Database and ORM
- **Neon Database**: Serverless PostgreSQL for production data storage
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **Drizzle Kit**: Database migration and schema management tools

### 3D Graphics and Audio
- **React Three Fiber**: React renderer for Three.js
- **React Three Drei**: Helper components and utilities for 3D scenes
- **React Three Postprocessing**: Visual effects and post-processing pipeline
- **Three.js**: Core 3D graphics library

### UI Framework
- **Radix UI**: Accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for interface elements
- **Class Variance Authority**: Type-safe CSS class composition

### State Management and Data Fetching
- **Zustand**: Lightweight state management
- **TanStack React Query**: Server state management and caching
- **Date-fns**: Date manipulation utilities

### Development and Build Tools
- **Vite**: Fast development server and build tool
- **TypeScript**: Static type checking
- **ESBuild**: Fast JavaScript bundler for server code
- **PostCSS and Autoprefixer**: CSS processing pipeline

### Session and Storage
- **Connect PG Simple**: PostgreSQL session store for Express
- **Express Session**: Session middleware for user state persistence