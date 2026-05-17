import api from './api';

export async function fetchUsers() {
  const response = await api.get('/users');
  return response.data;
}

export async function deleteUser(id) {
  const response = await api.delete(`/users/${id}`);
  return response.data;
}

export async function blockUser(id, isBlocked) {
  const response = await api.patch(`/users/${id}/block`, { isBlocked });
  return response.data;
}
