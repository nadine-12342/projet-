import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { fetchProducts } from '../../services/productService';
import { fetchUsers } from '../../services/userService';
import { fetchOrders } from '../../services/orderService';
import LoadingSpinner from '../../components/LoadingSpinner';

const statCards = (counts) => [
  { title: 'Products', value: counts.products, icon: '📦', trend: '+12%' },
  { title: 'Users', value: counts.users, icon: '👥', trend: '+9%' },
  { title: 'Orders', value: counts.orders, icon: '🛒', trend: '+18%' },
  { title: 'Revenue', value: `$${counts.revenue.toLocaleString()}`, icon: '💰', trend: '+22%' },
];

export default function DashboardHome() {
  const [counts, setCounts] = useState({ products: 0, users: 0, orders: 0, revenue: 0 });
  const [recent, setRecent] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      setIsLoading(true);
      setError('');
      try {
        const [products, users, orders] = await Promise.all([
          fetchProducts(),
          fetchUsers(),
          fetchOrders(),
        ]);

        if (!mounted) return;

        const revenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
        setCounts({
          products: products.length,
          users: users.length,
          orders: orders.length,
          revenue,
        });

        setRecent(
          orders
            .slice()
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5)
            .map((order) => ({
              id: order._id || order.id,
              customer: order.customerName || order.user?.email || 'Guest',
              total: `$${order.total.toFixed(2)}`,
              status: order.status,
            }))
        );
      } catch (loadError) {
        console.error(loadError);
        setError('Unable to load dashboard analytics.');
      } finally {
        if (mounted) setIsLoading(false);
      }
    };

    loadData();
    return () => {
      mounted = false;
    };
  }, []);

  const cards = useMemo(() => statCards(counts), [counts]);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner size="lg" color="white" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="card border border-gray-800 bg-gray-900/80"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-gray-400">{card.title}</p>
                <p className="mt-4 text-3xl font-semibold text-white">{card.value}</p>
              </div>
              <div className="grid h-14 w-14 place-items-center rounded-3xl bg-gaming-purple/10 text-2xl">{card.icon}</div>
            </div>
            <p className="mt-4 text-sm text-green-400">{card.trend} vs last month</p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="card border border-gray-800 bg-gray-900/80"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-white">Revenue Overview</h3>
              <p className="text-sm text-gray-400">Monthly revenue performance with popular orders.</p>
            </div>
            <span className="rounded-2xl bg-gaming-purple/10 px-3 py-2 text-sm text-gaming-purple">+22%</span>
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl bg-gray-950/80 p-5">
              <p className="text-sm text-gray-400">Revenue</p>
              <p className="mt-2 text-3xl font-semibold text-white">${counts.revenue.toLocaleString()}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {['Visitors', 'Conversion', 'Average Order'].map((item, index) => (
                <div key={index} className="rounded-3xl bg-gray-950/80 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-gray-500">{item}</p>
                  <p className="mt-3 text-xl font-semibold text-white">{item === 'Visitors' ? '28.4k' : item === 'Conversion' ? '4.8%' : '$105'}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="card border border-gray-800 bg-gray-900/80"
        >
          <h3 className="text-xl font-semibold text-white mb-5">Latest Orders</h3>
          <div className="space-y-3">
            {recent.length === 0 ? (
              <p className="text-gray-400">No recent orders available.</p>
            ) : (
              recent.map((order) => (
                <div key={order.id} className="rounded-3xl bg-gray-950/80 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium text-white">{order.customer}</p>
                      <p className="text-sm text-gray-500">Order {order.id}</p>
                    </div>
                    <span className="text-sm text-gray-400">{order.status}</span>
                  </div>
                  <p className="mt-3 text-lg font-semibold text-gaming-purple">{order.total}</p>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>

      {error && <p className="text-red-400">{error}</p>}
    </div>
  );
}
