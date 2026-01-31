# Architecture & Design

## Overview
This project is a simple React based frontend application for managing products and inventory.
It provides a user interface for interacting with the Inventory API, allowing users to create, update, delete products, and manage inventory quantities.

---

## Overall Structure

### Framework & Tooling
- **React**
  - Used for building a component based user interface.
  - Functional components and React hooks ( useState ,  useEffect , useMemo) are used throughout.
- **React Router**
  - Handles client side routing between pages.
- **Tailwind CSS**
  - Utility first CSS framework used for rapid UI development.
  - Keeps styling close to components and avoids large CSS files.

---

## Application Structure

The application is organized into the following layers:

### Pages
- **InventoryPage**
  - Displays the current inventory.
  - Allows adding and removing inventory items locally.
  - Persists inventory changes via the backend API.
- **CreateProductPage**
  - Manages product creation, editing, and deletion.
  - Displays the full product list and allows inline editing.

### API Layer
- A small abstraction layer ( productApi, inventoryApi) wraps HTTP requests.
- All API communication goes through a shared request helper:
  - Handles JSON parsing
  - Centralizes error handling

This keeps API usage consistent and reduces duplication across components.

### Routing
- `/` → Inventory management page
- `/products/new` → Product management page

---

## Functional Requirements Mapping

### Products
- Fetch all products from the backend.
- Create new products.
- Update existing product names.
- Delete products.
- UI reflects backend state immediately after successful operations.

### Inventory
- Fetch current inventory state.
- Add inventory items locally before saving.
- Replace the entire inventory via the backend API.
- Reset inventory to an empty state.

---

## Key Design Decisions

- **Local UI state before persistence**
  - Inventory changes are managed locally before being saved.
  - Reduces unnecessary API calls and improves user experience.

- **Thin API abstraction**
  - Keeps components focused on UI logic.
  - Centralizes request and error handling.

- **Explicit loading and error states**
  - Each page manages loading, saving, and error feedback explicitly.
  - Improves user feedback and debuggability.

- **Minimal global state**
  - No external state management library is used.
  - React hooks are sufficient given the app’s size and complexity.

---

## Assumptions

- The backend API is available on the same origin.
- The application is used by a single user at a time.
- Data volume is relatively small.
- The UI is designed for clarity rather than complex workflows.
