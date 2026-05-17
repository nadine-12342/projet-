import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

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

export default function OrderDetailsModal({ order, isOpen, onClose, onStatusChange }) {
  const [isCopied, setIsCopied] = useState(false);

  const copyOrderId = () => {
    navigator.clipboard.writeText(order._id);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-0"
          >
            <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg bg-gray-900 border border-gray-800 shadow-2xl">
              {/* Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-800 bg-gray-900/95 px-6 py-4">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-white">Order Details</h2>
                  <p className="text-sm text-gray-400 mt-1">Order ID: {order._id?.slice(-8)}</p>
                </div>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-8">
                {/* Status Section */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Order Status</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                        <span className="text-gray-300">Status:</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusBadgeColor(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                        <span className="text-gray-300">Payment:</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${paymentBadgeColor(order.paymentStatus)}`}>
                          {order.paymentStatus}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Timeline</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-gray-400">
                        <span>Order Date:</span>
                        <span className="text-white">{new Date(order.createdAt).toLocaleDateString()}</span>
                      </div>
                      {order.shippedDate && (
                        <div className="flex justify-between text-gray-400">
                          <span>Shipped:</span>
                          <span className="text-cyan-400">{new Date(order.shippedDate).toLocaleDateString()}</span>
                        </div>
                      )}
                      {order.deliveredDate && (
                        <div className="flex justify-between text-gray-400">
                          <span>Delivered:</span>
                          <span className="text-green-400">{new Date(order.deliveredDate).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Customer Info */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="border-t border-gray-800 pt-6"
                >
                  <h3 className="text-lg font-semibold text-white mb-4">Customer Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                      <p className="text-gray-400 text-sm">Name</p>
                      <p className="text-white font-semibold">{order.customerName}</p>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                      <p className="text-gray-400 text-sm">Email</p>
                      <p className="text-white font-semibold break-all">{order.email}</p>
                    </div>
                  </div>
                </motion.div>

                {/* Shipping Address */}
                {order.shippingAddress && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="border-t border-gray-800 pt-6"
                  >
                    <h3 className="text-lg font-semibold text-white mb-4">Shipping Address</h3>
                    <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                      <p className="text-white">
                        {order.shippingAddress.street && `${order.shippingAddress.street}, `}
                        {order.shippingAddress.city && `${order.shippingAddress.city}, `}
                        {order.shippingAddress.country && `${order.shippingAddress.country} `}
                        {order.shippingAddress.zipCode && order.shippingAddress.zipCode}
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Items */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="border-t border-gray-800 pt-6"
                >
                  <h3 className="text-lg font-semibold text-white mb-4">Order Items</h3>
                  <div className="space-y-3">
                    {order.items && order.items.length > 0 ? (
                      order.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center bg-gray-800/50 rounded-lg p-4 border border-gray-700"
                        >
                          <div className="flex-1">
                            <p className="text-white font-semibold">{item.name || item.productName}</p>
                            <p className="text-gray-400 text-sm">Qty: {item.quantity || 1}</p>
                          </div>
                          <p className="text-gaming-purple font-bold text-lg">
                            ${(item.price * (item.quantity || 1)).toFixed(2)}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-400">No items in this order</p>
                    )}
                  </div>
                </motion.div>

                {/* Total */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="border-t border-gray-800 pt-6"
                >
                  <div className="flex justify-end">
                    <div className="w-full max-w-xs">
                      <div className="flex justify-between text-gray-300 mb-2">
                        <span>Subtotal:</span>
                        <span>${order.total?.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-white text-lg font-bold border-t border-gray-700 pt-3">
                        <span>Total:</span>
                        <span className="text-gaming-purple">${order.total?.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Payment Info */}
                {order.paymentInfo && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="border-t border-gray-800 pt-6"
                  >
                    <h3 className="text-lg font-semibold text-white mb-4">Payment Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {order.paymentInfo.method && (
                        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                          <p className="text-gray-400 text-sm">Method</p>
                          <p className="text-white font-semibold">{order.paymentInfo.method}</p>
                        </div>
                      )}
                      {order.paymentInfo.transactionId && (
                        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                          <p className="text-gray-400 text-sm">Transaction ID</p>
                          <p className="text-white font-semibold break-all">{order.paymentInfo.transactionId}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Tracking Info */}
                {order.trackingNumber && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="border-t border-gray-800 pt-6"
                  >
                    <h3 className="text-lg font-semibold text-white mb-4">Tracking Information</h3>
                    <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Tracking Number</p>
                        <p className="text-white font-semibold">{order.trackingNumber}</p>
                      </div>
                      <button
                        onClick={copyOrderId}
                        className="px-4 py-2 bg-gaming-purple/20 hover:bg-gaming-purple/30 text-gaming-purple rounded-lg transition-all"
                      >
                        {isCopied ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="sticky bottom-0 flex items-center justify-between border-t border-gray-800 bg-gray-900/95 px-6 py-4 gap-3">
                <button
                  onClick={onClose}
                  className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-all"
                >
                  Close
                </button>
                <div className="flex gap-3">
                  <button
                    onClick={handlePrint}
                    className="px-4 py-2 bg-gaming-cyan/20 hover:bg-gaming-cyan/30 text-gaming-cyan rounded-lg transition-all"
                  >
                    Print Invoice
                  </button>
                  <button
                    onClick={() => onStatusChange(order._id, 'Delivered')}
                    disabled={order.status === 'Delivered'}
                    className="px-4 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded-lg transition-all disabled:opacity-50"
                  >
                    Mark Delivered
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
