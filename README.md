# Weather App

A responsive weather application built with **React, TypeScript, and Vite**, featuring weather information, city selection, internationalization, and a feature-based architecture.

**Live Demo:** [weather-app.vercel.app](https://weather-app-six-zeta-98.vercel.app/)

**GitHub Repository:** [github.com/alirezaaa1194/weather-app](https://github.com/alirezaaa1194/weather-app)

## Tech Stack

- **React + TypeScript** – Building a component-based application with type safety.
- **Vite** – Fast development environment and build tooling.
- **React Router (Data Mode)** – Application routing and route-level data management.
- **TanStack Query (React Query)** – Server state management, data caching, and asynchronous data synchronization.
- **Axios** – HTTP requests and API communication.
- **Material UI (MUI)** – UI components and theming.
- **React Context API** – Managing application-wide client state.
- **i18next + react-i18next** – Internationalization and multi-language support.

## Getting Started

### Prerequisites

Make sure you have Node.js and npm installed.

### Installation

Clone the repository:

```bash
git clone https://github.com/alirezaaa1194/weather-app.git
```

Navigate to the project directory:

```bash
cd weather-app
```

Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Vite will start the application locally. Open the URL displayed in your terminal (usually `http://localhost:5173`).

### Production Build

To generate an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Project Architecture

The project follows a **Feature-Based Architecture**, organizing code around application features rather than grouping everything by technical file type.

All application source code lives inside the `src` directory.

### Directory Structure

```text
src/
├── app/
├── assets/
├── contexts/
├── features/
├── hooks/
├── pages/
├── services/
└── shared/
```

### App (`src/app`)

Contains the application foundation and global configurations.

- `App.tsx` – Root application component.
- `AppProviders.tsx` – Combines global providers required by the application.
- `routes.ts` – Defines application routes using React Router Data Mode.
- `theme/` – MUI theme configuration, including `theme.ts` and `emotion-cache.ts`.
- `styles/` – Global styles, including fonts, colors, and base styles.

### Features (`src/features`)

Contains feature-specific functionality.

Each feature is organized independently and can contain its own subdirectories depending on its requirements:

- `components/` – UI components belonging to the feature.
- `api/` – API request definitions and endpoints related to the feature.
- `services/` – Feature-specific business logic and service functions.
- `hooks/` – Custom React hooks used within the feature.
- `types/` – TypeScript types and interfaces associated with the feature.

This approach keeps related functionality together and makes the codebase easier to maintain, extend, and scale.

### Shared (`src/shared`)

Contains reusable resources that are shared across multiple features and are not tied to any specific feature.

It can include:

- `components/` – Reusable UI components.
- `services/` – Shared services and utilities.
- `configs/` – Shared configuration modules.
- `hooks/` – Reusable hooks.
- `types/` – Common TypeScript definitions.

### Pages (`src/pages`)

Contains page-level entry points.

Each page acts as a composition layer, bringing together the relevant feature components to build the actual page.

For example, the login page renders its corresponding login feature component instead of containing all the page logic itself.

### Contexts (`src/contexts`)

Contains React Context providers used to manage global client-side state across the application.

### Hooks (`src/hooks`)

Contains application-level custom hooks that are independent of specific features.

### Services (`src/services`)

Contains application-level service functions that are independent of individual features and do not belong to shared, feature-specific functionality.

### Assets (`src/assets`)

Contains static application assets such as images and fonts.

Application logos and other publicly accessible static files are placed in the `public` directory.

## State Management

The application separates client state from server state based on their responsibilities.

- **TanStack Query:** Handles server state, including API data fetching, caching, and synchronization.
- **React Context API:** Manages global client-side state shared across different parts of the application.
- **Local Storage:** Persists selected user preferences and demo login information across browser sessions.

## Internationalization (i18n)

The application supports multiple languages using:

- `i18next`
- `react-i18next`
- `i18next-browser-languagedetector`

Language selection is persisted in Local Storage to maintain the user's preferred language across page reloads and browser sessions.

## Authentication Note

The login functionality is implemented as a demonstration flow for this project.

The entered username is stored in Local Storage to preserve the login state. This is intentionally simplified and is not intended for production authentication.

In a production application, authentication should be handled through a secure backend implementation. Session credentials or tokens should be managed using an appropriate security strategy, such as `HttpOnly`, `Secure`, and `SameSite` cookies where applicable.
