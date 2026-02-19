import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LeaveProvider } from './context/LeaveContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/DashboardLayout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import FacultyDashboard from './pages/FacultyDashboard';
import ApplyLeavePage from './pages/ApplyLeavePage';
import LeaveStatusPage from './pages/LeaveStatusPage';
import HODDashboard from './pages/HODDashboard';
import HODRequestsPage from './pages/HODRequestsPage';
import PrincipalDashboard from './pages/PrincipalDashboard';
import PrincipalRequestsPage from './pages/PrincipalRequestsPage';

function RootRedirect() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-50">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  const routes = { faculty: '/faculty', hod: '/hod', principal: '/principal' };
  return <Navigate to={routes[user.role] || '/login'} replace />;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LeaveProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#1e293b',
                color: '#f1f5f9',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: '500',
                padding: '12px 16px',
              },
              success: {
                iconTheme: { primary: '#10b981', secondary: '#fff' },
              },
              error: {
                iconTheme: { primary: '#ef4444', secondary: '#fff' },
              },
            }}
          />
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Faculty routes */}
            <Route
              element={
                <ProtectedRoute allowedRoles={['faculty']}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/faculty" element={<FacultyDashboard />} />
              <Route path="/faculty/apply" element={<ApplyLeavePage />} />
              <Route path="/faculty/status" element={<LeaveStatusPage />} />
            </Route>

            {/* HOD routes */}
            <Route
              element={
                <ProtectedRoute allowedRoles={['hod']}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/hod" element={<HODDashboard />} />
              <Route path="/hod/requests" element={<HODRequestsPage />} />
            </Route>

            {/* Principal routes */}
            <Route
              element={
                <ProtectedRoute allowedRoles={['principal']}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/principal" element={<PrincipalDashboard />} />
              <Route path="/principal/requests" element={<PrincipalRequestsPage />} />
            </Route>

            {/* Root / catch-all */}
            <Route path="/" element={<RootRedirect />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </LeaveProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
