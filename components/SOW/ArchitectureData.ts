export const ArchitectureData = `
End-to-End Software Architecture & Development Documentation
Version: 1.0 | Date: 2025-12-16

1. System Overview

1.1 Objective
The Application is a specialized Financial Product Issuance and Management System. It facilitates the end-to-end lifecycle of financial instruments, primarily Market Linked Debentures (MLD) and Non-Convertible Debentures (NCD).

1.2 Tech Stack
- Frontend Framework: React 18+ (TypeScript)
- Styling: Tailwind CSS, Lucide React
- State Management: React useState, useEffect (Lifted State)
- Routing: Client-side conditional rendering
- Build Tool: Vite

2. Architecture & Design Pattern
The application follows a Monolithic Component-Based Architecture.

2.1 Key Design Principles
1. Lifted State: Global state residing in App.tsx.
2. Modular Features: Components grouped by domain (products, launch, masters).
3. Shared UI Library: Centralized TechComponents.
4. Mock Service Layer: Local data persistence via state.

3. Directory Structure
src/
- App.tsx (ROOT CONTROLLER)
- types.ts (DATA MODELS)
- components/
  - Header.tsx, Sidebar.tsx, Dashboard.tsx
  - products/ (Product Issuance & Management)
  - launch/ (Launch Menu - 12 Screens)
  - masters/ (Master Data Management)
  - SOW/ (Documentation Generator)

4. UI-to-Code Traceability Matrix

Screen: Login / Auth
File: Login.tsx
Component: Login

Screen: Main Dashboard
File: Dashboard.tsx
Component: Dashboard

Screen: New Product Creation
File: components/products/ProductIssuance.tsx
Component: ProductIssuance (Main Stepper)

Screen: Product Details (NCD)
File: components/products/NCDProductSection.tsx
Logic: Conditional rendering inside ProductIssuance

Screen: Trade Screen
File: components/products/TradeScreen.tsx
Component: TradeScreen

Screen: Master Data (Issuers/Assets)
File: components/masters/MastersDashboard.tsx
Component: MastersDashboard

Screen: Launch Menu
File: components/launch/*
Component: Various (LaunchDesignation, LaunchSubscription, etc.)

5. Core Workflows

5.1 Product Issuance Workflow
Location: components/products/ProductIssuance.tsx
- Uses 'currentStep' for wizard navigation.
- Managed via 'formData' state.
- Distinct rendering paths for NCD (NCD*.tsx) and MLD.

5.2 Master Data Management
Location: components/masters/MastersDashboard.tsx
- Configurable Table Architecture.
- Columns defined in MASTER_CONFIG.

6. Implementation Guide

Scn 1: Adding a New Field
1. Update Interface in types.ts.
2. Update initial state in ProductIssuance.tsx.
3. Add <TechInput> in the relevant section component.

Scn 2: Adding a New Master
1. Create new component in masters/.
2. Add type definition.
3. Register route in App.tsx.

7. Data Models (Key Types)
- Product: Central entity with ~100 fields.
- Issuer: Issuing entity.
- Investor: Buying entity.
- Subscription: Transaction link.

8. Deployment
Command: npm run build
Output: dist/ folder (Static HTML/JS/CSS)
`;
