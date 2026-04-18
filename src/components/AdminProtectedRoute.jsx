import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { Shield, Loader2 } from 'lucide-react';

const AdminProtectedRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [isAdmin, setIsAdmin] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuthAndRole = async () => {
      try {
        const session = await authService.getSession();
        setIsAuthenticated(!!session);
        
        if (session) {
          const adminStatus = await authService.isAdmin();
          setIsAdmin(adminStatus);
        }
      } catch (error) {
        setIsAuthenticated(false);
        setIsAdmin(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthAndRole();

    // Subscribe to auth state changes
    const subscription = authService.onAuthStateChange((event, session) => {
      setIsAuthenticated(!!session);
      if (session) {
        authService.isAdmin().then(setIsAdmin);
      } else {
        setIsAdmin(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: 'var(--color-bg)'
      }}>
        <div className="flex items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-green-600" />
          <span className="text-stone-600">Checking permissions...</span>
        </div>
      </div>
    );
  }

  // Not authenticated - redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Authenticated but not admin - show access denied or redirect
  if (!isAdmin) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: '#f5f5f4'
      }}>
        <div className="text-center p-8 bg-white rounded-2xl shadow-lg max-w-md">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-stone-800 mb-2">Access Denied</h2>
          <p className="text-stone-600 mb-6">
            You don't have permission to access this page. This area is restricted to administrators only.
          </p>
          <a 
            href="/dashboard" 
            className="inline-block px-6 py-3 bg-green-700 text-white font-semibold rounded-full hover:bg-green-800 transition-colors"
          >
            Go to Dashboard
          </a>
        </div>
      </div>
    );
  }

  // Admin confirmed - render children
  return children;
};

export default AdminProtectedRoute;
