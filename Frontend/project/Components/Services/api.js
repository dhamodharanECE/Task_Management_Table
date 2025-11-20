import axios from 'axios';

// Use your deployed backend URL
const API_BASE_URL = 'https://task-management-table-iebe.vercel.app/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const taskAPI = {
  getAllTasks: () => api.get('/tasks'),
  getTaskById: (id) => api.get(`/tasks/${id}`),
  createTask: (taskData) => api.post('/tasks', taskData),
  updateTask: (id, taskData) => api.put(`/tasks/${id}`, taskData),
  deleteTask: (id) => api.delete(`/tasks/${id}`),
};

export default api;