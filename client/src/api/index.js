import api from './axios';

// Auth
export const mentorRegister = (formData) => api.post('/auth/mentor/register', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const mentorLogin = (data) => api.post('/auth/mentor/login', data);
export const studentRegister = (data) => api.post('/auth/student/register', data);
export const studentLogin = (data) => api.post('/auth/student/login', data);
export const deleteStudentAccount = () => api.delete('/auth/student/me');
export const adminLogin = (data) => api.post('/auth/admin/login', data);
export const getMe = () => api.get('/auth/me');

// Mentor
export const getMentorProfile = () => api.get('/mentor/profile');
export const updateMentorProfile = (formData) => api.put('/mentor/profile', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getMentorStudents = () => api.get('/mentor/students');

// Student
export const getStudentProfile = () => api.get('/student/profile');
export const getStudentMentor = () => api.get('/student/mentor');
export const fileComplaint = (data) => api.post('/student/complaint', data);
export const getStudentComplaints = () => api.get('/student/complaints');

// Match
export const matchMentors = (data) => api.post('/match', data);

// Payment
export const createOrder = (data) => api.post('/payment/create-order', data);
export const completePayment = (data) => api.post('/payment/complete', data);

// Admin
export const getAdminStats = () => api.get('/admin/stats');
export const getAdminMentors = () => api.get('/admin/mentors');
export const getAdminComplaints = () => api.get('/admin/complaints');
export const resolveComplaint = (id) => api.put(`/admin/complaints/${id}/resolve`);
