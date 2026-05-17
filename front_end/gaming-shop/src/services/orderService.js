import api from './api';

// Fetch all orders or filter by status
export async function fetchOrders(status = null) {
  try {
    const url = status ? `/orders?status=${status}` : '/orders';
    const response = await api.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching orders:', error);
    throw error;
  }
}

// Get single order by ID
export async function getOrderById(id) {
  try {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching order details:', error);
    throw error;
  }
}

// Create new order
export async function createOrder(orderData) {
  try {
    const response = await api.post('/orders', orderData);
    return response.data;
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
}

// Update order status
export async function updateOrderStatus(id, status) {
  try {
    const response = await api.patch(`/orders/${id}/status`, { status });
    return response.data;
  } catch (error) {
    console.error('Error updating order status:', error);
    throw error;
  }
}

// Update payment status
export async function updatePaymentStatus(id, paymentStatus) {
  try {
    const response = await api.patch(`/orders/${id}/payment-status`, { paymentStatus });
    return response.data;
  } catch (error) {
    console.error('Error updating payment status:', error);
    throw error;
  }
}

// Process refund
export async function refundOrder(id) {
  try {
    const response = await api.patch(`/orders/${id}/refund`);
    return response.data;
  } catch (error) {
    console.error('Error processing refund:', error);
    throw error;
  }
}

// Delete order
export async function deleteOrder(id) {
  try {
    const response = await api.delete(`/orders/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting order:', error);
    throw error;
  }
}

// Get user orders
export async function getUserOrders(userId) {
  try {
    const response = await api.get(`/orders/user/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user orders:', error);
    throw error;
  }
}
