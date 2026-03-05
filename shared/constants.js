// Prioridades de tareas
const PRIORITIES = {
  LOW: 'low',
  NORMAL: 'normal',
  HIGH: 'high',
};

// Estados de tareas
const TASK_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
};

// Endpoints de la API
const API_BASE_URL = 'http://localhost:3000/api';

const ENDPOINTS = {
  TASKS: `${API_BASE_URL}/tasks`,
  REMINDERS: `${API_BASE_URL}/reminders`,
};

module.exports = { PRIORITIES, TASK_STATUS, ENDPOINTS, API_BASE_URL };
