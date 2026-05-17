import api from './api';

export async function login(email, password) {
  const response = await api.post('/auth/login', { email, password });
  const result = response.data;

  return {
    token: result.token,
    user: result.user ?? {
      email,
      role: email.toLowerCase() === 'admin@gmail.com' ? 'admin' : 'user',
    },
  };
}

export async function register({ name, email, password }) {
  const response = await api.post('/auth/register', { name, email, password });
  return response.data;
}

export function clearAuthStorage() {
  window.localStorage.removeItem('authToken');
  window.localStorage.removeItem('authUser');
}
