import { useEffect, useMemo, useState } from 'react';
import { fetchOrders, fetchProducts } from '../../services/orderService';
import LoadingSpinner from '../../components/LoadingSpinner';

const trends = [
  { label: 'Conversion', value: '4.5%' },
  { label: 'Cart Abandonment', value: '32%' },
  { label: 'Returning Visitors', value: '28%' },
];

export default function AnalyticsPage() {
  const [orders, setOrders] = useState([]);
  const [productsCount, setProductsCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadAnalytics = async () => {
      setIsLoading(true);
      setError('');
      try {
        const ordersResponse = await fetchOrders();
        const productList = await fetchProducts();
        if (!active) return;
        setOrders(ordersResponse || []);
        setProductsCount(productList?.length || 0);
      } catch (loadError) {
        console.error(loadError);
        setError('Unable to load analytics.');
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadAnalytics();
    return () => {
      active = false;
    };
  }, []);

  const revenue = useMemo(() => orders.reduce((sum, order) => sum + (order.total || 0), 0), [orders]);
  const averageOrder = useMemo(() => (orders.length ? revenue / orders.length : 0), [orders, revenue]);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner size="lg" color="white" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="card border border-gray-800 bg-gray-900/80 p-6">
          <p className="text-sm text-gray-400 uppercase tracking-[0.2em]">Total Revenue</p>
          <p className="mt-4 text-3xl font-semibold text-white">${revenue.toLocaleString()}</p>
        </div>
        <div className="card border border-gray-800 bg-gray-900/80 p-6">
          <p className="text-sm text-gray-400 uppercase tracking-[0.2em]">Total Orders</p>
          <p className="mt-4 text-3xl font-semibold text-white">{orders.length}</p>
        </div>
        <div className="card border border-gray-800 bg-gray-900/80 p-6">
          <p className="text-sm text-gray-400 uppercase tracking-[0.2em]">Catalog Size</p>
          <p className="mt-4 text-3xl font-semibold text-white">{productsCount}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="card border border-gray-800 bg-gray-900/80 p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Sales Breakdown</h2>
          <div className="space-y-4">
            {orders.slice(0, 5).map((order) => (
              <div key={order._id} className="rounded-3xl bg-gray-950/80 p-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-semibold text-white">Order {order._id.slice(-6)}</span>
                  <span className="text-sm text-gray-500">{order.status}</span>
                </div>
                <p className="mt-2 text-sm text-gray-300">${order.total?.toFixed(2) ?? '0.00'}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card border border-gray-800 bg-gray-900/80 p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Key Metrics</h2>
          <div className="space-y-4">
            {trends.map((trend) => (
              <div key={trend.label} className="rounded-3xl bg-gray-950/80 p-4">
                <p className="text-sm text-gray-400">{trend.label}</p>
                <p className="mt-2 text-2xl font-semibold text-white">{trend.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {error && <p className="text-red-400">{error}</p>}
    </div>
  );
}
