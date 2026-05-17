import { motion } from 'framer-motion';
import LoadingSpinner from '../LoadingSpinner';

const statusBadgeColor = (status) => {
  const colors = {
    Pending: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
    Processing: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
    Shipped: 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30',
    Delivered: 'bg-green-500/20 text-green-400 border border-green-500/30',
    Cancelled: 'bg-red-500/20 text-red-400 border border-red-500/30',
  };
  return colors[status] || 'bg-gray-500/20 text-gray-400 border border-gray-500/30';
};

const paymentBadgeColor = (status) => {
  const colors = {
    Paid: 'bg-green-500/20 text-green-400 border border-green-500/30',
    Unpaid: 'bg-red-500/20 text-red-400 border border-red-500/30',
    Refunded: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
  };
  return colors[status] || 'bg-gray-500/20 text-gray-400 border border-gray-500/30';
};

export default function OrdersTable({
  orders,
  isLoading,
  onViewOrder,
  onRefund,
  onDelete,
}) {
  return (
    <div className="card border border-gray-800 bg-gray-900/80 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-800 bg-gray-800/50">
            <tr className="text-xs uppercase tracking-wider text-gray-400">
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3 hidden sm:table-cell">Email</th>
              <th className="px-4 py-3">Items</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {isLoading ? (
              <tr>
                <td colSpan="8" className="py-12 text-center">
                  <LoadingSpinner size="lg" color="white" />
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan="8" className="px-4 py-12 text-center text-gray-400">
                  No orders found
                </td>
              </tr>
            ) : (
              orders.map((order, index) => (
                <motion.tr
                  key={order._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-gray-800/50 transition-colors"
                >
                  <td className="px-4 py-3 font-mono text-gaming-cyan">{order._id?.slice(-8)}</td>
                  <td className="px-4 py-3 font-medium text-white">{order.customerName || 'Guest'}</td>
                  <td className="px-4 py-3 text-gray-400 hidden sm:table-cell truncate">{order.email}</td>
                  <td className="px-4 py-3 text-gray-300">
                    {order.items?.length || 0} item{order.items?.length !== 1 ? 's' : ''}
                  </td>
                  <td className="px-4 py-3 font-semibold text-gaming-purple">${order.total?.toFixed(2) ?? '0.00'}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${paymentBadgeColor(order.paymentStatus)}`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${statusBadgeColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onViewOrder(order)}
                        className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-semibold"
                        title="View details"
                      >
                        View
                      </button>
                      <button
                        onClick={() => onRefund(order._id)}
                        disabled={order.status === 'Cancelled' || order.paymentStatus === 'Refunded'}
                        className="text-orange-400 hover:text-orange-300 transition-colors text-sm font-semibold disabled:opacity-50"
                        title="Refund order"
                      >
                        Refund
                      </button>
                      <button
                        onClick={() => onDelete(order._id)}
                        className="text-red-400 hover:text-red-300 transition-colors text-sm font-semibold"
                        title="Delete order"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
