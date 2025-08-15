import axios from 'axios';

const API = axios.create({ baseURL: 'http://127.0.0.1:8000/api' });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Add this part:
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token invalid or expired
      localStorage.removeItem('token');
      window.location.href = '/'; // force re-login
    }
    return Promise.reject(error);
  }
);


export const loginUser = (credentials) => API.post('/users/login', credentials);
export const refreshToken = () => API.post('/users/token/refresh/', { refresh: localStorage.getItem('refresh') });
export const fetchProfile = () => API.get('/users/me');
export const fetchDoctors = () => API.get('/doctors/');
export const createAppointment = (data) => API.post('/appointments/', data);
export const fetchAppointments = () => API.get('/appointments/');
export const getSlots = () => axios.get('http://127.0.0.1:8000/api/doctors/slots/');
export const fetchDoctorLeaves = (doctorId) => API.get(`/doctors/${doctorId}/leaves/`);
