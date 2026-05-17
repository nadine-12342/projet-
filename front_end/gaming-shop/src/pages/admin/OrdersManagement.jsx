import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fetchOrders, updateOrderStatus, refundOrder, deleteOrder } from '../../services/orderService';
import OrderDetailsModal from '../../components/admin/OrderDetailsModal';
import OrdersTable from '../../components/admin/OrdersTable';
import OrderStats from '../../components/admin/OrderStats';

const statusOptions = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function OrdersManagement() {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Load orders
  useEffect(() => {
    let active = true;

    const loadOrders = async () => {
      setIsLoading(true);
      setError('');
      try {
        const data = await fetchOrders();
        if (!active) return;
        setOrders(data || []);
      } catch (loadError) {
        console.error(loadError);
        if (active) setError('Unable to load orders. Please try again.');
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadOrders();
    return () => {
      active = false;
    };
  }, []);

  // Filter orders
  useEffect(() => {
    let result = [...orders];

    // Search filter
    if (search) {
      const term = search.toLowerCase();
      result = result.filter((order) =>
        order._id?.toLowerCase().includes(term) ||
        order.customerName?.toLowerCase().includes(term) ||
        order.email?.toLowerCase().includes(term)
      );
    }

    // Status filter
    if (statusFilter) {
      result = result.filter((order) => order.status === statusFilter);
    }

    // Date filter
    if (dateFilter !== 'all') {
      const now = new Date();
      const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

      result = result.filter((order) => {
        const orderDate = new Date(order.createdAt);
        if (dateFilter === 'today') return orderDate >= startOfToday;
        if (dateFilter === 'week') return orderDate >= startOfWeek;
        if (dateFilter === 'month') return orderDate >= startOfMonth;
        return true;
      });
    }

    setFilteredOrders(result);
  }, [orders, search, statusFilter, dateFilter]);

  // Handle status change
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const updated = await updateOrderStatus(orderId, newStatus);
      setOrders((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));
      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder(updated);
      }
    } catch (statusError) {
      console.error(statusError);
      setError('Unable to update order status.');
    }
  };

  // Handle refund
  const handleRefund = async (orderId) => {
    if (!window.confirm('Mark this order as refunded? This action cannot be undone.')) return;
    try {
      const updated = await refundOrder(orderId);
      setOrders((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));
      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder(updated);
      }
    } catch (refundError) {
      console.error(refundError);
      setError('Unable to process refund.');
    }
  };

  // Handle delete
  const handleDelete = async (orderId) => {
    if (!window.confirm('Delete this order? This action cannot be undone.')) return;
    try {
      await deleteOrder(orderId);
      setOrders((prev) => prev.filter((item) => item._id !== orderId));
      if (selectedOrder && selectedOrder._id === orderId) {
        setIsModalOpen(false);
        setSelectedOrder(null);
      }
    } catch (deleteError) {
      console.error(deleteError);
      setError('Unable to delete order.');
    }
  };

  // View order details
  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  // Calculate stats
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
  const pendingOrders = orders.filter((o) => o.status === 'Pending').length;
  const shippedOrders = orders.filter((o) => o.status === 'Shipped').length;

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <OrderStats
        totalOrders={totalOrders}
        totalRevenue={totalRevenue}
        pendingOrders={pendingOrders}
        shippedOrders={shippedOrders}
      />

      {/* Header & Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card border border-gray-800 bg-gray-900/80"
      >
        <div className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold text-white">Orders Management</h2>
            <p className="text-gray-400">Track and manage all customer orders</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by ID, name, or email..."
              className="input-field col-span-1 md:col-span-2"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field"
            >
              <option value="">All Status</option>
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="input-field"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>

          {(search || statusFilter || dateFilter !== 'all') && (
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 6a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zm0 8a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z" clipRule="evenodd" />
              </svg>
              Showing {filteredOrders.length} of {totalOrders} orders
            </div>
          )}
        </div>
      </motion.div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card border border-red-500/30 bg-red-500/10 p-4"
        >
          <p className="text-red-400">{error}</p>
        </motion.div>
      )}

      {/* Orders Table */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <OrdersTable
          orders={filteredOrders}
          isLoading={isLoading}
          onViewOrder={handleViewOrder}
          onRefund={handleRefund}
          onDelete={handleDelete}
        />
      </motion.div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
}
