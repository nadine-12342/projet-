import { motion } from 'framer-motion';

export default function OrderStats({ totalOrders, totalRevenue, pendingOrders, shippedOrders }) {
  const stats = [
    {
      label: 'Total Orders',
      value: totalOrders,
      color: 'text-white',
      bgColor: 'bg-gray-800/30',
      icon: '📦',
    },
    {
      label: 'Total Revenue',
      value: `$${totalRevenue.toFixed(2)}`,
      color: 'text-gaming-purple',
      bgColor: 'bg-gaming-purple/10',
      icon: '💰',
    },
    {
      label: 'Pending Orders',
      value: pendingOrders,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/10',
      icon: '⏳',
    },
    {
      label: 'In Transit',
      value: shippedOrders,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      icon: '🚚',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`card border border-gray-800 ${stat.bgColor} p-6`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-400 text-sm">{stat.label}</p>
              <p className={`text-3xl font-bold ${stat.color} mt-2`}>{stat.value}</p>
            </div>
            <span className="text-2xl opacity-60">{stat.icon}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
