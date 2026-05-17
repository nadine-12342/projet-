import { Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import Admin from '../pages/Admin';
import DashboardHome from '../pages/admin/DashboardHome';
import ProductsManagement from '../pages/admin/ProductsManagement';
import UsersManagement from '../pages/admin/UsersManagement';
import OrdersManagement from '../pages/admin/OrdersManagement';
import AnalyticsPage from '../pages/admin/AnalyticsPage';

export const adminRoutes = (
  <Route
    path="/admin"
    element={
      <ProtectedRoute>
        <Admin />
      </ProtectedRoute>
    }
  >
    <Route index element={<DashboardHome />} />
    <Route path="products" element={<ProductsManagement />} />
    <Route path="users" element={<UsersManagement />} />
    <Route path="orders" element={<OrdersManagement />} />
    <Route path="analytics" element={<AnalyticsPage />} />
    <Route path="*" element={<Navigate to="/admin" replace />} />
  </Route>
);
