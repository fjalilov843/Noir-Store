# NOIR Store

A premium multi-category e-commerce web application built with React and TypeScript. NOIR focuses on a clean shopping experience, reusable UI components, and a structured frontend architecture.

## Features

- Product catalogue and individual product detail pages
- Product management area with create, edit, and delete operations
- Shopping cart with quantity controls and browser storage persistence
- Registration and login flows with access-token refresh handling
- Protected customer routes and role-based admin route
- Checkout flow
- Multilingual interface: English, Russian, Tajik, Arabic, and Simplified Chinese
- Light and dark theme toggle
- Loading, empty, and error states with toast notifications
- Responsive layouts for different screen sizes

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4 and SCSS
- React Router
- TanStack Query
- Redux Toolkit
- Axios
- React Hook Form and Zod
- i18next and react-i18next
- Lucide React

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

```bash
git clone https://github.com/fjalilov843/Noir-Store.git
cd Noir-Store
npm install
```

### Run locally

```bash
npm run dev
```

Vite will print the local development URL in the terminal.

### Production build

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

Application code is organized under `src/`, including:

- `components/` — reusable interface and feature components
- `context/` — cart and toast contexts
- `data/` — API clients and data access functions
- `hooks/` — reusable React and TanStack Query hooks
- `layouts/` — shared application layout
- `pages/` — route-level pages
- `redux/` — application store and authentication state
- `schema/` — form validation schemas
- `scss/` — global styles and Tailwind entry
- `types/` — TypeScript types
- `utils/` — routing, internationalization, and utility functions

## Notes

- Product and authentication features communicate with the API service configured in the source code. The corresponding API service must be available for those flows to work.
- The shopping cart is persisted in the browser using local storage.
- This repository contains the frontend application; it does not include the implementation of the external API service.

## License

No license has been added to this repository yet.
