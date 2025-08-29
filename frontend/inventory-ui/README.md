
# Inventory UI (Angular)

A clean Angular (standalone) frontend for your Spring Boot Inventory System.

## Backend it expects
- Base URL: `http://localhost:8089`
- API prefix: `/api`
- Endpoints implemented in your backend:
  - `GET /api/products`, `GET /api/products/{id}`, `POST /api/products`, `DELETE /api/products/{id}`
  - `GET /api/categories`, `GET /api/categories/{id}`, `POST /api/categories`, `DELETE /api/categories/{id}`
  - `GET /api/suppliers`, `GET /api/suppliers/{id}`, `POST /api/suppliers`, `DELETE /api/suppliers/{id}`
  - `POST /api/users/register`, `POST /api/users/login`

> If you also add `PUT /api/<entity>/{id}` in the backend, you can enable the commented-out update() methods and Edit buttons.

## Run locally
```bash
cd inventory-ui
npm install
npm start
# open http://localhost:4200
```
Make sure your Spring Boot app is running on `:8089`. CORS is already enabled in your backend for `http://localhost:4200`.

## Structure
- Standalone components (no NgModule)
- Simple auth: stores the logged-in user in `localStorage` (no JWT yet)
- Features: Dashboard, Products, Categories, Suppliers

## Where to add edits
- To switch API base, edit `src/environments/environment.ts`
- To enable editing via PUT, uncomment the `update()` methods in services and add Edit buttons.
