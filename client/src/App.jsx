import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from './store/authStore';
import { ToastProvider } from './components/ui/Toast';

import Landing from './pages/Landing';
import FreeResources from './pages/FreeResources';
import MentorSignup from './pages/MentorSignup';
import MentorLogin from './pages/MentorLogin';
import MentorOnboarding from './pages/MentorOnboarding';
import MentorDashboard from './pages/MentorDashboard';
import MentorStudents from './pages/MentorStudents';
import StudentQuiz from './pages/StudentQuiz';
import MentorResults from './pages/MentorResults';
import Payment from './pages/Payment';
import StudentDashboard from './pages/StudentDashboard';
import StudentComplaint from './pages/StudentComplaint';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function ProtectedRoute({ children, role }) {
  const { user, token } = useAuthStore();
  if (!token || !user) return <Navigate to={role === 'mentor' ? '/mentor/login' : role === 'admin' ? '/admin/login' : '/student/quiz'} replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/resources" element={<FreeResources />} />
          <Route path="/mentor/signup" element={<MentorSignup />} />
          <Route path="/mentor/login" element={<MentorLogin />} />
          <Route path="/mentor/onboarding" element={
            <ProtectedRoute role="mentor"><MentorOnboarding /></ProtectedRoute>
          } />
          <Route path="/mentor/dashboard" element={
            <ProtectedRoute role="mentor"><MentorDashboard /></ProtectedRoute>
          } />
          <Route path="/mentor/students" element={
            <ProtectedRoute role="mentor"><MentorStudents /></ProtectedRoute>
          } />
          <Route path="/student/quiz" element={<StudentQuiz />} />
          <Route path="/mentors/results" element={<MentorResults />} />
          <Route path="/payment/:mentorId" element={<Payment />} />
          <Route path="/student/dashboard" element={
            <ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>
          } />
          <Route path="/student/complaint" element={
            <ProtectedRoute role="student"><StudentComplaint /></ProtectedRoute>
          } />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={
            <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}
