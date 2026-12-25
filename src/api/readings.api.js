import { apiClient } from '@/api/client';

export const readingsApi = {
  listByDate: (date, { signal } = {}) =>
    apiClient.get('/readings', { params: { date }, signal }).then((res) => res.data.readings),
  create: ({ date, slot, value }) =>
    apiClient.post('/readings', { date, slot, value }).then((res) => res.data.reading),
  update: (id, { date, slot, value }) =>
    apiClient.put(`/readings/${id}`, { date, slot, value }).then((res) => res.data.reading),
  remove: (id) => apiClient.delete(`/readings/${id}`).then(() => undefined),
};
