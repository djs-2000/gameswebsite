import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import SignIn from './pages/SignIn';
import AITutor from './pages/AITutor';
import PracticeHub from './pages/PracticeHub';
import GraphingCalculator from './pages/GraphingCalculator';
import LearnHub from './pages/LearnHub';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="flex items-center justify-center h-screen bg-slate-900 text-white">Loading...</div>;
  if (!user) return <Navigate to="/signin" replace />;

  return <>{children}</>;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/signin" element={<SignIn />} />

      <Route element={
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      }>
        <Route path="/" element={<Navigate to="/tutor" replace />} />
        <Route path="/tutor" element={<AITutor />} />
        <Route path="/practice" element={<PracticeHub />} />
        <Route path="/graphing" element={<GraphingCalculator />} />
        <Route path="/learn" element={<LearnHub />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
