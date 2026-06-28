import axios from 'axios';

const api = axios.create({
  baseURL: 'https://todo-management-application-ujjm.onrender.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getTodos = (params) => api.get('/todos', { params });
export const getTodoById = (id) => api.get(`/todos/${id}`);
export const createTodo = (data) => api.post('/todos', data);
export const updateTodo = (id, data) => api.put(`/todos/${id}`, data);
export const deleteTodo = (id) => api.delete(`/todos/${id}`);

export default api;
