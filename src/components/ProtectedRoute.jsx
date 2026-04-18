import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { authService } from '../services/authService';

const ProtectedRoute = ({ children, allowGuest = true }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [isGuest, setIsGuest] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check for guest session first
        const guestSession = authService.isGuest();
        if (guestSession && allowGuest) {
          setIsGuest(true);
          setIsAuthenticated(true);
          setIsLoading(false);
          return;
        }

        // Check for real auth session
        const session = await authService.getSession();
        setIsAuthenticated(!!session);
        setIsGuest(false);
      } catch (error) {
        setIsAuthenticated(false);
        setIsGuest(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();

    // Subscribe to auth state changes
    const subscription = authService.onAuthStateChange((event, session) => {
      if (session) {
        setIsAuthenticated(true);
        setIsGuest(false);
      } else if (!authService.isGuest()) {
        setIsAuthenticated(false);
        setIsGuest(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [allowGuest]);

  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: 'var(--color-bg)'
      }}>
        <div className="spinner" style={{ width: '40px', height: '40px' }} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Pass guest status to children via context or cloneElement if needed
  return children;
};

export default ProtectedRoute;
