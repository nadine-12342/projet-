import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fetchUsers, blockUser, deleteUser } from '../../services/userService';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadUsers = async () => {
      setIsLoading(true);
      setError('');
      try {
        const data = await fetchUsers();
        if (!active) return;
        setUsers(data || []);
      } catch (loadError) {
        console.error(loadError);
        setError('Unable to load users.');
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadUsers();
    return () => {
      active = false;
    };
  }, []);

  const filteredUsers = users.filter((user) => {
    const query = search.toLowerCase();
    const matchesSearch = user.name?.toLowerCase().includes(query) || user.email?.toLowerCase().includes(query);
    const matchesStatus = statusFilter === 'All' || (statusFilter === 'Blocked' ? user.isBlocked : !user.isBlocked);
    return matchesSearch && matchesStatus;
  });

  const handleBlock = async (user) => {
    try {
      const updated = await blockUser(user._id || user.id, !user.isBlocked);
      setUsers((prev) => prev.map((item) => (item._id === updated._id || item.id === updated.id ? updated : item)));
    } catch (blockError) {
      console.error(blockError);
      setError('Unable to update user status.');
    }
  };

  const handleDelete = async (user) => {
    if (!window.confirm(`Delete ${user.email}?`)) return;
    try {
      await deleteUser(user._id || user.id);
      setUsers((prev) => prev.filter((item) => (item._id || item.id) !== (user._id || user.id)));
    } catch (deleteError) {
      console.error(deleteError);
      setError('Unable to delete user.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="card border border-gray-800 bg-gray-900/80">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white">Users Management</h2>
            <p className="text-gray-400">Review registered accounts and manage access for the platform.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search users..."
              className="input-field w-full sm:w-80"
            />
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="input-field w-full sm:w-52"
            >
              <option value="All">All users</option>
              <option value="Active">Active</option>
              <option value="Blocked">Blocked</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card border border-gray-800 bg-gray-900/80 overflow-x-auto">
        <table className="min-w-full text-left text-sm text-gray-300">
          <thead className="border-b border-gray-800 text-xs uppercase tracking-[0.2em] text-gray-500">
            <tr>
              <th className="px-4 py-4">User</th>
              <th className="px-4 py-4">Email</th>
              <th className="px-4 py-4">Role</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {isLoading ? (
              <tr>
                <td colSpan="5" className="py-12 text-center">
                  <LoadingSpinner size="lg" color="white" />
                </td>
              </tr>
            ) : filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-gray-400">No users found.</td>
              </tr>
            ) : (
              filteredUsers.map((user, index) => (
                <motion.tr
                  key={user._id || user.id || index}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.03 }}
                >
                  <td className="px-4 py-4">
                    <p className="font-medium text-white">{user.name || 'Unknown'}</p>
                  </td>
                  <td className="px-4 py-4 text-gray-300">{user.email}</td>
                  <td className="px-4 py-4 text-gray-300">{user.role || 'customer'}</td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${user.isBlocked ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'}`}>
                      {user.isBlocked ? 'Blocked' : 'Active'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-3">
                      <button onClick={() => handleBlock(user)} className="text-cyan-300 hover:text-cyan-200">
                        {user.isBlocked ? 'Unblock' : 'Block'}
                      </button>
                      <button onClick={() => handleDelete(user)} className="text-red-400 hover:text-red-300">
                        Delete
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
        {error && <p className="p-4 text-sm text-red-400">{error}</p>}
      </div>
    </div>
  );
}
