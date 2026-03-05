import axios from 'axios';
import { getAuth } from 'firebase/auth';

const API_URL = 'http://localhost:3000/api';

const getAuthHeader = async () => {
  const user = getAuth().currentUser;
  if (!user) throw new Error('No autenticado');
  const token = await user.getIdToken();
  return { Authorization: `Bearer ${token}` };
};

// Tareas
export const getTasks = async () => {
  const headers = await getAuthHeader();
  const { data } = await axios.get(`${API_URL}/tasks`, { headers });
  return data;
};

export const createTask = async (task) => {
  const headers = await getAuthHeader();
  const { data } = await axios.post(`${API_URL}/tasks`, task, { headers });
  return data;
};

export const updateTask = async (id, updates) => {
  const headers = await getAuthHeader();
  const { data } = await axios.put(`${API_URL}/tasks/${id}`, updates, { headers });
  return data;
};

export const deleteTask = async (id) => {
  const headers = await getAuthHeader();
  const { data } = await axios.delete(`${API_URL}/tasks/${id}`, { headers });
  return data;
};

// Recordatorios
export const getReminders = async () => {
  const headers = await getAuthHeader();
  const { data } = await axios.get(`${API_URL}/reminders`, { headers });
  return data;
};

export const createReminder = async (reminder) => {
  const headers = await getAuthHeader();
  const { data } = await axios.post(`${API_URL}/reminders`, reminder, { headers });
  return data;
};

export const deleteReminder = async (id) => {
  const headers = await getAuthHeader();
  const { data } = await axios.delete(`${API_URL}/reminders/${id}`, { headers });
  return data;
};
