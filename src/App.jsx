import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Home from './pages/Home.jsx';
import Dashboard from './pages/Dashboard.jsx';
import AuthPage from './pages/AuthPage.jsx';
import Heatmap from './pages/Heatmap.jsx';
import Market from './pages/Market.jsx';
import About from './pages/About.jsx';
import HyperGraphDevice from './pages/HyperGraphDevice.jsx';
import ProtectedRoute from './components/ProtectedRoutes.jsx';
import Registration from './components/Registration/Registration.jsx';
import UserData from './components/landingPage/usersData/UsersData.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { PageLoader } from './components/LoadingStates.jsx';
import { useAuth } from './context/AuthContext-simple.jsx';

function App() {
  const { isRegistered, isAuthenticated } = useAuth();

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-black text-white">
        <Suspense fallback={<PageLoader message="Loading EchoNet..." />}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/heatmap" element={<Heatmap />} />
            <Route path="/data" element={<UserData />} />
            <Route path="/about" element={<About />} />
            <Route path="/market" element={<Market />} />

            {/* Registration Route - only for authenticated but not registered users */}
            {!isRegistered && (
              <Route
                path="/registration"
                element={
                  isAuthenticated ? <Registration /> : <Navigate to="/auth" replace />
                }
              />
            )}

            {/* Protected Dashboard Routes */}
            <Route
              path="/dashboard/*"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/hypergraph"
              element={
                <ProtectedRoute>
                  <HyperGraphDevice />
                </ProtectedRoute>
              }
            />

            {/* Catch all - redirect to home or dashboard based on auth status */}
            <Route 
              path="*" 
              element={
                isAuthenticated && isRegistered 
                  ? <Navigate to="/dashboard" replace /> 
                  : <Navigate to="/" replace />
              } 
            />
          </Routes>
        </Suspense>
      </div>
    </ErrorBoundary>
  );
}

export default App;
