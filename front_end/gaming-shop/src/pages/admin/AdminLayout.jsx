import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: '📊' },
  { to: '/admin/products', label: 'Products', icon: '📦' },
  { to: '/admin/orders', label: 'Orders', icon: '📋' },
  { to: '/admin/users', label: 'Users', icon: '👥' },
  { to: '/admin/messages', label: 'Messages', icon: '💬' },
  { to: '/admin/analytics', label: 'Analytics', icon: '📈' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gaming-dark text-white flex">
      <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-gray-950 border-r border-gray-800 shadow-2xl transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:static`}>
        <div className="flex items-center justify-between px-6 py-6 border-b border-gray-800">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-gaming-purple/70">Gaming Shop</p>
            <h2 className="text-2xl font-gaming font-bold text-white">Admin Panel</h2>
          </div>
          <button
            type="button"
            className="lg:hidden text-gray-400 hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
        </div>

        <div className="px-6 py-6">
          <div className="rounded-3xl bg-gray-900/80 border border-gray-800 p-4 mb-6">
            <p className="text-xs uppercase text-gray-400 tracking-[0.24em]">Signed in as</p>
            <p className="mt-3 font-medium text-white">{user?.email || 'Admin'}</p>
            <p className="text-sm text-gray-400">{user?.role === 'admin' ? 'Administrator' : 'Customer'}</p>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    active ? 'bg-gaming-purple text-white shadow-glow' : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-8">
            <button
              type="button"
              onClick={logout}
              className="w-full btn-secondary"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 lg:pl-72">
        <header className="sticky top-0 z-20 bg-gray-950/95 border-b border-gray-800 px-6 py-5 backdrop-blur-sm">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="lg:hidden text-gray-400 hover:text-white"
                onClick={() => setSidebarOpen(true)}
              >
                ☰
              </button>
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-gray-400">Admin Console</p>
                <h1 className="text-xl font-semibold text-white">Welcome back, {user?.email?.split('@')[0]}</h1>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="rounded-2xl bg-gray-900/70 px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 transition">Notifications</button>
              <div className="rounded-2xl bg-gaming-purple/10 px-4 py-3 text-sm text-gaming-purple">Admin</div>
            </div>
          </div>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
