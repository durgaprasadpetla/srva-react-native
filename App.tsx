
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

import MainLayout from './components/layout/MainLayout';
import Login from './pages/Login';
import Home from './pages/Home';
import Leads from './pages/Leads';
import Products from './pages/Products';
import Users from './pages/Users';
import Banners from './pages/Banners';
import Trainings from './pages/Trainings';
import Profile from './pages/Profile';
import { Role } from './types';

const ProtectedRoutes: React.FC = () => {
    const { isAuthenticated, user } = useAuth();
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <MainLayout>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/leads" element={<Leads />} />
                <Route path="/products" element={<Products />} />
                {(user?.role === Role.SUPER_ADMIN || user?.role === Role.ADMIN) && (
                    <Route path="/users" element={<Users />} />
                )}
                {user?.role === Role.SUPER_ADMIN && (
                    <Route path="/banners" element={<Banners />} />
                )}
                <Route path="/trainings" element={<Trainings />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </MainLayout>
    );
};

const AppRoutes = () => {
  const { isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/*" element={<ProtectedRoutes />} />
    </Routes>
  );
};


const App = () => {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <AppRoutes />
        </Router>
      </DataProvider>
    </AuthProvider>
  );
};

export default App;
