import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost';

const authAPI = axios.create({
  baseURL: `${API_BASE_URL}:8001`,
});

const studentAPI = axios.create({
  baseURL: `${API_BASE_URL}:8002`,
});

const courseAPI = axios.create({
  baseURL: `${API_BASE_URL}:8003`,
});

const paymentAPI = axios.create({
  baseURL: `${API_BASE_URL}:8004`,
});

const notificationAPI = axios.create({
  baseURL: `${API_BASE_URL}:8005`,
});

// Auth Service
export const login = (credentials) => authAPI.post('/login', credentials);
export const validateToken = (token) => authAPI.post('/validate', { token });

// Student Service
export const getStudent = (id) => studentAPI.get(`/students/${id}`);
export const createStudent = (student) => studentAPI.post('/students', student);

// Course Service
export const getCourses = () => courseAPI.get('/courses');
export const getCourse = (id) => courseAPI.get(`/courses/${id}`);
export const enrollInCourse = (courseId, studentId) => 
  courseAPI.post(`/courses/${courseId}/enroll`, { studentId });

// Payment Service
export const createPayment = (payment) => paymentAPI.post('/payments', payment);
export const getPayment = (id) => paymentAPI.get(`/payments/${id}`);

// Notification Service
export const sendNotification = (notification) => notificationAPI.post('/notifications', notification);
export const getNotification = (id) => notificationAPI.get(`/notifications/${id}`);

// Health checks
export const checkHealth = async () => {
  const services = ['8001', '8002', '8003', '8004', '8005'];
  const results = {};
  
  for (const port of services) {
    try {
      const response = await axios.get(`${API_BASE_URL}:${port}/health`);
      results[port] = response.data;
    } catch (error) {
      results[port] = { status: 'error', error: error.message };
    }
  }
  
  return results;
};