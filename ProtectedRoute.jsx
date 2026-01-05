
import React, { useEffect } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Loader2 } from 'lucide-react';

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { user, loading, isAdmin, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Show loading spinner while auth checks are running
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black gap-4">
        <Loader2 className="h-12 w-12 animate-spin text-red-600" />
        <p className="text-gray-400 text-sm">Verifying permissions...</p>
      </div>
    );
  }

  // Not logged in -> Redirect to login
  if (!user) {
    // Save the location we were trying to go to
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Logged in but Admin required and user is NOT admin
  if (requireAdmin && !isAdmin) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white p-4 text-center">
            <h1 className="text-4xl font-bold mb-4 text-red-600">Access Denied</h1>
            <p className="text-gray-400 mb-8 max-w-md">
              Your account ({user.email}) does not have administrator privileges.
            </p>
            <div className="flex gap-4">
              <a href="/" className="bg-white/10 px-6 py-2 rounded-lg hover:bg-white/20 transition-colors">
                Return Home
              </a>
              <button 
                onClick={() => {
                  signOut().then(() => navigate('/login'));
                }}
                className="bg-red-600 px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Sign Out
              </button>
            </div>
        </div>
    );
  }

  // Valid access
  return children;
};

export default ProtectedRoute;
