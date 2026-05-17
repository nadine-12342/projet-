# Orders Management System - Architecture Diagram

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                     GAMING SHOP E-COMMERCE                       │
│                    ORDERS MANAGEMENT SYSTEM                       │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │        Admin Dashboard (localhost:5173/admin)             │   │
│  ├──────────────────────────────────────────────────────────┤   │
│  │                                                            │   │
│  │  ┌─ Sidebar Menu ─┐    ┌─── Main Content Area ────┐     │   │
│  │  │ • Dashboard    │    │  OrdersManagement Page   │     │   │
│  │  │ • Products     │    │  ┌──────────────────────┐ │     │   │
│  │  │ • Users        │    │  │  Stats Cards (4)     │ │     │   │
│  │  │ • Orders    ★  │    │  │ • Total Orders       │ │     │   │
│  │  │ • Messages     │    │  │ • Total Revenue      │ │     │   │
│  │  │ • Settings     │    │  │ • Pending Orders     │ │     │   │
│  │  └────────────────┘    │  │ • In Transit Orders  │ │     │   │
│  │                         │  └──────────────────────┘ │     │   │
│  │                         │                            │     │   │
│  │                         │  ┌──────────────────────┐ │     │   │
│  │                         │  │  Filters & Search    │ │     │   │
│  │                         │  │ ┌──────────────────┐ │ │     │   │
│  │                         │  │ │ Search by ID     │ │ │     │   │
│  │                         │  │ │ Filter by Status │ │ │     │   │
│  │                         │  │ │ Filter by Date   │ │ │     │   │
│  │                         │  │ └──────────────────┘ │ │     │   │
│  │                         │  └──────────────────────┘ │     │   │
│  │                         │                            │     │   │
│  │                         │  ┌──────────────────────┐ │     │   │
│  │                         │  │  Orders Table        │ │     │   │
│  │                         │  │ ┌──────────────────┐ │ │     │   │
│  │                         │  │ │ Order ID         │ │ │     │   │
│  │                         │  │ │ Customer Name    │ │ │     │   │
│  │                         │  │ │ Email            │ │ │     │   │
│  │                         │  │ │ Items Count      │ │ │     │   │
│  │                         │  │ │ Total Price      │ │ │     │   │
│  │                         │  │ │ Payment Status   │ │ │     │   │
│  │                         │  │ │ Order Status     │ │ │     │   │
│  │                         │  │ │ Actions          │ │ │     │   │
│  │                         │  │ │ [View][Refund]   │ │ │     │   │
│  │                         │  │ │ [Delete]         │ │ │     │   │
│  │                         │  │ └──────────────────┘ │ │     │   │
│  │                         │  └──────────────────────┘ │     │   │
│  │                         │                            │     │   │
│  │                         │  Modal (on View Click)    │     │   │
│  │                         │  ┌──────────────────────┐ │     │   │
│  │                         │  │ Order Details Modal  │ │     │   │
│  │                         │  │ • Order Info         │ │     │   │
│  │                         │  │ • Customer Info      │ │     │   │
│  │                         │  │ • Shipping Address   │ │     │   │
│  │                         │  │ • Order Items        │ │     │   │
│  │                         │  │ • Payment Info       │ │     │   │
│  │                         │  │ • Tracking Number    │ │     │   │
│  │                         │  │ • Timeline           │ │     │   │
│  │                         │  │ [Print][Delivered]   │ │     │   │
│  │                         │  └──────────────────────┘ │     │   │
│  │                         └────────────────────────────┘     │   │
│  │                                                            │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  Components:                                                     │
│  • OrdersManagement.jsx (Main Page)                             │
│  • OrdersTable.jsx (Reusable Table Component)                   │
│  • OrderDetailsModal.jsx (Details Modal)                        │
│  • OrderStats.jsx (Statistics Cards)                            │
│                                                                   │
│  Services:                                                       │
│  • orderService.js (API Calls)                                  │
│  • api.js (Axios Instance with JWT)                             │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
                            ▲                  ▲
                            │ HTTP/JWT         │ API Calls
                            │                  │
┌───────────────────────────┴──────────────────┴──────────────────┐
│                        API LAYER (Axios)                        │
│               src/services/orderService.js                      │
├───────────────────────────────────────────────────────────────┤
│ • fetchOrders()        → GET /orders                            │
│ • getOrderById()       → GET /orders/:id                        │
│ • updateOrderStatus()  → PATCH /orders/:id/status               │
│ • refundOrder()        → PATCH /orders/:id/refund               │
│ • deleteOrder()        → DELETE /orders/:id                     │
│ • updatePaymentStatus()→ PATCH /orders/:id/payment-status       │
│ • createOrder()        → POST /orders                           │
│                                                                 │
│ Authentication: JWT Token in Authorization Header              │
└───────────────────────────────────────────────────────────────┘
                            ▲                  ▲
                            │ HTTP/JSON        │ REST Calls
                            │                  │
┌───────────────────────────┴──────────────────┴──────────────────┐
│                  BACKEND (NestJS/Express)                       │
│              http://localhost:3000/orders                       │
├───────────────────────────────────────────────────────────────┤
│                                                                 │
│  OrdersController (API Routes)                                 │
│  ├─ POST   /orders           → createOrder()                   │
│  ├─ GET    /orders           → findAll()                       │
│  ├─ GET    /orders?status=   → findAll(status)                 │
│  ├─ GET    /orders/:id       → findById(id)                    │
│  ├─ GET    /orders/user/:id  → findByUserId(id)                │
│  ├─ PATCH  /orders/:id/status→ updateStatus(id, status)        │
│  ├─ PATCH  /orders/:id/payment-status→ updatePaymentStatus()   │
│  ├─ PATCH  /orders/:id/refund→ refund(id)                      │
│  └─ DELETE /orders/:id       → delete(id)                      │
│                                                                 │
│  OrdersService (Business Logic)                                │
│  ├─ create()                                                   │
│  ├─ findAll()                                                  │
│  ├─ findById()                                                 │
│  ├─ findByUserId()                                             │
│  ├─ findByStatus()                                             │
│  ├─ updateStatus()   [Sets shippedDate/deliveredDate]          │
│  ├─ updatePaymentStatus()                                      │
│  ├─ refund()         [Sets status=Cancelled, payment=Refunded] │
│  └─ delete()                                                   │
│                                                                 │
│  OrdersModule (Dependency Injection)                           │
│  ├─ Imports: MongooseModule                                    │
│  ├─ Providers: OrdersService                                   │
│  └─ Controllers: OrdersController                              │
│                                                                 │
└───────────────────────────────────────────────────────────────┘
                            ▲                  ▲
                            │ Queries/Updates  │ CRUD Operations
                            │                  │
┌───────────────────────────┴──────────────────┴──────────────────┐
│                  DATABASE (MongoDB)                             │
├───────────────────────────────────────────────────────────────┤
│                                                                 │
│  Orders Collection (MongoDB)                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ _id: ObjectId                                           │   │
│  │ userId: string              (Customer ID)               │   │
│  │ customerName: string        (John Doe)                  │   │
│  │ email: string               (john@example.com)          │   │
│  │ items: Array[                                           │   │
│  │   { name, price, quantity }                             │   │
│  │ ]                                                       │   │
│  │ total: number               ($1299.99)                  │   │
│  │ status: string              (Pending/Processing/...)    │   │
│  │ paymentStatus: string       (Paid/Unpaid/Refunded)      │   │
│  │ shippingAddress: Object {                               │   │
│  │   street, city, country, zipCode                        │   │
│  │ }                                                       │   │
│  │ paymentInfo: Object {                                   │   │
│  │   method, transactionId                                 │   │
│  │ }                                                       │   │
│  │ trackingNumber: string      (optional)                  │   │
│  │ shippedDate: Date           (auto-set)                  │   │
│  │ deliveredDate: Date         (auto-set)                  │   │
│  │ createdAt: Date             (timestamp)                 │   │
│  │ updatedAt: Date             (timestamp)                 │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  Indexes:                                                       │
│  • _id (primary)                                               │
│  • createdAt (sorting)                                         │
│  • userId (user queries)                                       │
│  • status (filtering)                                          │
│                                                                 │
└───────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                      USER INTERACTION                            │
└─────────────────┬───────────────────────────────────────────────┘
                  │
                  ▼
         ┌────────────────────┐
         │  Click "View" on   │
         │  Order in Table    │
         └────────┬───────────┘
                  │
                  ▼
    ┌─────────────────────────────┐
    │ OrdersTable Component       │
    │ calls onViewOrder()         │
    └────────┬────────────────────┘
             │
             ▼
    ┌────────────────────────────────────────┐
    │ OrdersManagement Page                  │
    │ handleViewOrder(order)                 │
    │ setSelectedOrder(order)                │
    │ setIsModalOpen(true)                   │
    └────────┬───────────────────────────────┘
             │
             ▼
    ┌────────────────────────────────────────┐
    │ OrderDetailsModal Renders              │
    │ with order data                        │
    └────────┬───────────────────────────────┘
             │
             ├─→ Click "Mark Delivered"
             │      ▼
             │   handleStatusChange(id, 'Delivered')
             │      ▼
             │   updateOrderStatus(id, 'Delivered')  [API Call]
             │      ▼
             │   PATCH /orders/:id/status
             │      ▼
             │   OrdersController.updateStatus()
             │      ▼
             │   OrdersService.updateStatus()
             │      ▼
             │   Order.findByIdAndUpdate()
             │      ▼
             │   MongoDB Updates Document
             │      ▼
             │   Return Updated Order
             │      ▼
             │   setState(updated)
             │      ▼
             │   Modal Re-renders with New Status
             │      ▼
             │   Table Updates Automatically
             │
             ├─→ Click "Print Invoice"
             │      ▼
             │   window.print()
             │      ▼
             │   Browser Print Dialog
             │
             ├─→ Click "Copy Tracking"
             │      ▼
             │   navigator.clipboard.writeText()
             │      ▼
             │   "Copied!" Message
             │
             └─→ Click Close Button
                  ▼
             setIsModalOpen(false)
                  ▼
             Modal Closes with Animation
```

---

## Component Hierarchy

```
Admin Dashboard
│
├── AdminLayout
│   ├── Sidebar (Navigation)
│   └── Main Content
│       │
│       └── Outlet (Route Content)
│           │
│           ├── DashboardHome
│           ├── ProductsManagement
│           ├── UsersManagement
│           │
│           └── OrdersManagement ★ (NEW)
│               │
│               ├── OrderStats (NEW)
│               │   ├── Stat Card 1
│               │   ├── Stat Card 2
│               │   ├── Stat Card 3
│               │   └── Stat Card 4
│               │
│               ├── Filter Panel
│               │   ├── Search Input
│               │   ├── Status Dropdown
│               │   └── Date Dropdown
│               │
│               ├── OrdersTable (NEW)
│               │   └── Table Rows (dynamic)
│               │       ├── Order ID
│               │       ├── Customer Info
│               │       ├── Order Details
│               │       ├── Status Badge
│               │       └── Action Buttons
│               │
│               └── OrderDetailsModal (NEW)
│                   ├── Header
│                   ├── Status Section
│                   ├── Customer Info
│                   ├── Shipping Address
│                   ├── Order Items
│                   ├── Payment Info
│                   ├── Tracking Info
│                   └── Footer Actions
│
└── Other Pages...
```

---

## State Management Flow

```
OrdersManagement Component State:

{
  orders: [],              ← All orders from API
  filteredOrders: [],      ← Filtered by search/status/date
  search: '',              ← Search term
  statusFilter: '',        ← Selected status filter
  dateFilter: 'all',       ← Selected date filter
  isLoading: false,        ← Loading indicator
  error: '',               ← Error message
  selectedOrder: null,     ← Currently selected order
  isModalOpen: false       ← Modal visibility
}

Actions:
├── setSearch(value)           → Triggers filtering
├── setStatusFilter(value)      → Triggers filtering
├── setDateFilter(value)        → Triggers filtering
├── handleViewOrder(order)      → Opens modal
├── handleStatusChange()        → API call
├── handleRefund()              → API call
└── handleDelete()              → API call
```

---

## API Communication Sequence

```
Client (React)           API Layer            Backend (NestJS)      Database (MongoDB)
     │                      │                       │                       │
     │─ Search Input ────────────────────────────────────────────────────────│
     │                      │                       │                       │
     │─ Fetch Orders ──────>│─ GET /orders ──────>│─ findAll() ───────────>│
     │                      │                       │    ↑                   │
     │                      │                       │    └─ query ──────────>│
     │                      │                       │<─ return docs ────────│
     │<─ JSON Response ─────│<─ 200 OK ───────────│                       │
     │                      │                       │                       │
     │─ Click View ─────────────────────────────────────────────────────────│
     │                      │                       │                       │
     │─ Get Details ──────>│─ GET /orders/:id ──>│─ findById() ──────────>│
     │                      │                       │    ↑                   │
     │                      │                       │    └─ query ──────────>│
     │                      │                       │<─ return doc ────────│
     │<─ Order Object ─────│<─ 200 OK ───────────│                       │
     │                      │                       │                       │
     │─ Update Status ─────>│─ PATCH /orders/:id/status ────────────────────│
     │  {status: 'Shipped'} │     Body: {status} │─ updateStatus() ─────>│
     │                      │                       │    ↑                   │
     │                      │                       │    ├─ findByIdAndUpdate│
     │                      │                       │    └─ shippedDate=now │
     │                      │                       │<─ updated doc ──────│
     │<─ Updated Order ────│<─ 200 OK ───────────│                       │
     │                      │                       │                       │
     │─ Refund ────────────>│─ PATCH /orders/:id/refund ────────────────────│
     │                      │                       │─ refund() ───────────>│
     │                      │                       │    └─ Set Cancelled + │
     │                      │                       │       Refunded        │
     │                      │                       │<─ updated doc ──────│
     │<─ Refunded Order ───│<─ 200 OK ───────────│                       │
     │                      │                       │                       │
     │─ Delete ───────────>│─ DELETE /orders/:id ──────────────────────────│
     │                      │                       │─ delete() ──────────>│
     │                      │                       │    └─ findByIdAndDelete│
     │                      │                       │<─ deleted doc ──────│
     │<─ Success ─────────│<─ 200 OK ───────────│                       │
     │                      │                       │                       │
```

---

## File Structure

```
orders-management/
│
├── BACKEND
│   └── back-end/src/orders/
│       ├── orders.controller.ts      [API Routes]
│       ├── orders.service.ts         [Business Logic]
│       ├── orders.module.ts          [Module Config]
│       └── schemas/
│           └── order.schema.ts       [MongoDB Schema]
│
├── FRONTEND
│   └── front_end/gaming-shop/src/
│       ├── pages/admin/
│       │   └── OrdersManagement.jsx  [Main Page]
│       │
│       ├── components/admin/
│       │   ├── OrdersTable.jsx       [Table Component]
│       │   ├── OrderDetailsModal.jsx [Modal Component]
│       │   └── OrderStats.jsx        [Stats Component]
│       │
│       └── services/
│           └── orderService.js       [API Service]
│
└── DOCUMENTATION
    ├── ORDERS_SYSTEM_SUMMARY.md
    ├── ORDERS_MANAGEMENT.md
    ├── ORDERS_API_REFERENCE.md
    ├── ORDERS_IMPLEMENTATION_CHECKLIST.md
    ├── ORDERS_TESTING_GUIDE.md
    ├── DELIVERY_COMPLETE.md
    └── ARCHITECTURE_DIAGRAM.md ← (This File)
```

---

**Version:** 1.0.0
**Status:** ✅ Complete and Production Ready
**Last Updated:** 2026-05-12
