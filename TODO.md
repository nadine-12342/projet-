# TODO - Admin Dashboard Upgrade (Products/Users/Messages)

## Step 1 — Repo understanding (done)

- Identified current admin pages: ProductsManagement, UsersManagement, OrdersManagement, AnalyticsPage.
- Found Messages nav item in AdminLayout but no Messages route/page exists.
- Found backend products/users endpoints without admin authorization.

## Step 2 — Frontend: Messages page + routing (pending)

- Create `front_end/gaming-shop/src/pages/admin/messages/MessagesManagement.jsx` (inbox UI: list, filter by status, view thread, mark as answered).
- Add `/admin/messages` route in `front_end/gaming-shop/src/routes/AdminRoutes.jsx`.
- Add `front_end/gaming-shop/src/services/messageService.js`.

## Step 3 — Backend: Messages module (pending)

- Create `back-end/src/messages/` module with:
  - message schema
  - controller/service
  - protected admin endpoints for listing/updating
  - public endpoint for user to create a message
- Add module import in `back-end/src/app.module.ts`.

## Step 4 — Backend: Admin guard for products/users (pending)

- Add JWT auth guard + admin-only authorization for:
  - `POST /products`, `PATCH /products/:id`, `DELETE /products/:id`, etc.
  - `GET /users`, `DELETE /users/:id`, `PATCH /users/:id/block`.

## Step 5 — Frontend: Authorization robustness (pending)

- Ensure admin pages are protected by role (already done in ProtectedRoute) and handle API 401/403 errors gracefully.

## Step 6 — Test (pending)

- Verify:
  - non-admin cannot access `/admin/*`
  - admin can CRUD products and manage users
  - messages inbox works
