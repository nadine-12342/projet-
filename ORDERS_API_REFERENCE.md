# Orders API Reference

## Base URL

```
http://localhost:3000/orders
```

## Authentication

All endpoints require JWT token in Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## Endpoints

### 1. GET /orders

Fetch all orders or filter by status.

**Query Parameters:**

```
status (optional) - Filter by status: Pending, Processing, Shipped, Delivered, Cancelled
```

**Request:**

```bash
GET /orders
GET /orders?status=Pending
```

**Response (200 OK):**

```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "customerName": "John Doe",
    "email": "john@example.com",
    "items": [
      {
        "name": "Gaming Laptop",
        "price": 1299.99,
        "quantity": 1
      }
    ],
    "total": 1299.99,
    "status": "Processing",
    "paymentStatus": "Paid",
    "shippingAddress": {
      "street": "123 Main St",
      "city": "New York",
      "country": "USA",
      "zipCode": "10001"
    },
    "paymentInfo": {
      "method": "Credit Card",
      "transactionId": "txn_12345678"
    },
    "trackingNumber": "TRACK123456789",
    "shippedDate": "2026-05-10T10:00:00Z",
    "createdAt": "2026-05-09T14:30:00Z",
    "updatedAt": "2026-05-10T10:00:00Z"
  }
]
```

---

### 2. GET /orders/:id

Get a single order by ID.

**Path Parameters:**

```
id (required) - MongoDB ObjectId of the order
```

**Request:**

```bash
GET /orders/507f1f77bcf86cd799439011
```

**Response (200 OK):**

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "userId": "507f1f77bcf86cd799439012",
  "customerName": "John Doe",
  "email": "john@example.com",
  "items": [...],
  "total": 1299.99,
  "status": "Processing",
  "paymentStatus": "Paid",
  ...
}
```

**Error Response (404 Not Found):**

```json
{
  "statusCode": 404,
  "message": "Order not found"
}
```

---

### 3. POST /orders

Create a new order.

**Request Body:**

```json
{
  "userId": "507f1f77bcf86cd799439012",
  "customerName": "John Doe",
  "email": "john@example.com",
  "items": [
    {
      "name": "Gaming Laptop",
      "price": 1299.99,
      "quantity": 1
    }
  ],
  "total": 1299.99,
  "status": "Pending",
  "paymentStatus": "Unpaid",
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "country": "USA",
    "zipCode": "10001"
  },
  "paymentInfo": {
    "method": "Credit Card",
    "transactionId": "txn_12345678"
  }
}
```

**Request:**

```bash
POST /orders
Content-Type: application/json

{...body...}
```

**Response (201 Created):**

```json
{
  "_id": "507f1f77bcf86cd799439011",
  ...same as get response...
}
```

---

### 4. PATCH /orders/:id/status

Update order status.

**Path Parameters:**

```
id (required) - MongoDB ObjectId of the order
```

**Request Body:**

```json
{
  "status": "Shipped"
}
```

**Valid Status Values:**

- `Pending` - Order placed, awaiting processing
- `Processing` - Order is being prepared
- `Shipped` - Order has been shipped
- `Delivered` - Order has been delivered
- `Cancelled` - Order has been cancelled

**Request:**

```bash
PATCH /orders/507f1f77bcf86cd799439011/status
Content-Type: application/json

{
  "status": "Shipped"
}
```

**Response (200 OK):**

```json
{
  "_id": "507f1f77bcf86cd799439011",
  ...order with updated status...,
  "status": "Shipped",
  "shippedDate": "2026-05-10T10:00:00Z"
}
```

**Behavior:**

- When status changes to "Shipped", `shippedDate` is automatically set
- When status changes to "Delivered", `deliveredDate` is automatically set

---

### 5. PATCH /orders/:id/payment-status

Update payment status.

**Path Parameters:**

```
id (required) - MongoDB ObjectId of the order
```

**Request Body:**

```json
{
  "paymentStatus": "Paid"
}
```

**Valid Payment Status Values:**

- `Paid` - Payment received
- `Unpaid` - Payment pending
- `Refunded` - Payment refunded

**Request:**

```bash
PATCH /orders/507f1f77bcf86cd799439011/payment-status
Content-Type: application/json

{
  "paymentStatus": "Paid"
}
```

**Response (200 OK):**

```json
{
  "_id": "507f1f77bcf86cd799439011",
  ...order with updated payment status...,
  "paymentStatus": "Paid"
}
```

---

### 6. PATCH /orders/:id/refund

Process refund (marks order as cancelled and payment as refunded).

**Path Parameters:**

```
id (required) - MongoDB ObjectId of the order
```

**Request:**

```bash
PATCH /orders/507f1f77bcf86cd799439011/refund
```

**Response (200 OK):**

```json
{
  "_id": "507f1f77bcf86cd799439011",
  ...order with updated status and payment...,
  "status": "Cancelled",
  "paymentStatus": "Refunded"
}
```

**Note:** This endpoint automatically sets both status to "Cancelled" and paymentStatus to "Refunded".

---

### 7. DELETE /orders/:id

Delete an order.

**Path Parameters:**

```
id (required) - MongoDB ObjectId of the order
```

**Request:**

```bash
DELETE /orders/507f1f77bcf86cd799439011
```

**Response (200 OK):**

```json
{
  "_id": "507f1f77bcf86cd799439011",
  ...deleted order data...
}
```

**Error Response (404 Not Found):**

```json
{
  "statusCode": 404,
  "message": "Order not found"
}
```

---

### 8. GET /orders/user/:userId

Get all orders for a specific user.

**Path Parameters:**

```
userId (required) - MongoDB ObjectId of the user
```

**Request:**

```bash
GET /orders/user/507f1f77bcf86cd799439012
```

**Response (200 OK):**

```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    ...order data...
  }
]
```

---

## Data Models

### Order Object

```typescript
interface Order {
  _id: ObjectId; // MongoDB Object ID
  userId: string; // Reference to User
  customerName: string; // Customer full name
  email: string; // Customer email address
  items: OrderItem[]; // Array of order items
  total: number; // Total order amount
  status: OrderStatus; // Current order status
  paymentStatus: PaymentStatus; // Payment status
  shippingAddress: Address; // Shipping address
  paymentInfo: PaymentInfo; // Payment information
  trackingNumber?: string; // Shipping tracking number
  shippedDate?: Date; // When order was shipped
  deliveredDate?: Date; // When order was delivered
  createdAt: Date; // Creation timestamp
  updatedAt: Date; // Last update timestamp
}

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
}

interface Address {
  street?: string;
  city?: string;
  country?: string;
  zipCode?: string;
}

interface PaymentInfo {
  method?: string;
  transactionId?: string;
}

type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";
type PaymentStatus = "Paid" | "Unpaid" | "Refunded";
```

---

## Error Responses

### 400 Bad Request

```json
{
  "statusCode": 400,
  "message": "Invalid request parameters"
}
```

### 401 Unauthorized

```json
{
  "statusCode": 401,
  "message": "Missing or invalid authentication token"
}
```

### 404 Not Found

```json
{
  "statusCode": 404,
  "message": "Order not found"
}
```

### 500 Internal Server Error

```json
{
  "statusCode": 500,
  "message": "Internal server error"
}
```

---

## Request Examples

### Using cURL

```bash
# Get all orders
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/orders

# Get orders filtered by status
curl -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:3000/orders?status=Pending"

# Get single order
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/orders/507f1f77bcf86cd799439011

# Create new order
curl -X POST \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"customerName":"John","email":"john@example.com",...}' \
  http://localhost:3000/orders

# Update order status
curl -X PATCH \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"Shipped"}' \
  http://localhost:3000/orders/507f1f77bcf86cd799439011/status

# Process refund
curl -X PATCH \
  -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/orders/507f1f77bcf86cd799439011/refund

# Delete order
curl -X DELETE \
  -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/orders/507f1f77bcf86cd799439011
```

### Using JavaScript/Fetch

```javascript
// Get all orders
const orders = await fetch("http://localhost:3000/orders", {
  headers: {
    Authorization: `Bearer ${token}`,
  },
}).then((r) => r.json());

// Update order status
const updated = await fetch(
  "http://localhost:3000/orders/507f1f77bcf86cd799439011/status",
  {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status: "Shipped" }),
  },
).then((r) => r.json());
```

---

## Response Status Codes

| Code | Meaning                                   |
| ---- | ----------------------------------------- |
| 200  | OK - Request successful                   |
| 201  | Created - Resource created                |
| 400  | Bad Request - Invalid parameters          |
| 401  | Unauthorized - Auth token missing/invalid |
| 404  | Not Found - Resource not found            |
| 500  | Server Error - Internal server error      |

---

## Rate Limiting

No rate limiting currently implemented. Please implement based on your needs.

---

## Pagination

Not currently implemented. For large datasets, implement pagination using:

```
GET /orders?page=1&limit=10&sort=-createdAt
```

---

## Sorting

Default sort: `-createdAt` (newest first)

---

**Last Updated:** 2026-05-12
**Version:** 1.0.0
