import { Outlet } from 'react-router-dom';
import AdminLayout from './admin/AdminLayout';

export default function Admin() {
  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
}
