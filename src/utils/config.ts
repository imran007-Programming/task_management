import Cookies from 'js-cookie';

export const API_BASE_URL = 'https://task-api-eight-flax.vercel.app';

export const auth = {
  getToken: () => Cookies.get('token'),
  setToken: (token: string) => Cookies.set('token', token, { expires: 7 }),
  removeToken: () => Cookies.remove('token'),

  getEmail: () => Cookies.get('userEmail'),
  setEmail: (email: string) => Cookies.set('userEmail', email, { expires: 7 }),
  removeEmail: () => Cookies.remove('userEmail'),

  logout: () => {
    Cookies.remove('token');
    Cookies.remove('userEmail');
  }
};

export const apiRequest = async (endpoint: string, options?: RequestInit) => {
  const token = auth.getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
    ...options?.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  return response;
};
