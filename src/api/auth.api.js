import { apiClient } from '@/api/client';

export const authApi = {
  register: ({ name, email, password }) =>
    apiClient.post('/auth/register', { name, email, password }).then((res) => res.data),
  login: ({ email, password }) =>
    apiClient.post('/auth/login', { email, password }).then((res) => res.data),
  me: (options) => apiClient.get('/auth/me', options).then((res) => res.data.user),
};
