import { supabase } from '../lib/supabaseClient';

// Guest user mock data
const GUEST_USER = {
  id: 'guest-user-id',
  email: 'guest@travel-eth.com',
  user_metadata: {
    full_name: 'Guest User',
    role: 'guest',
  },
  isGuest: true,
};

const GUEST_SESSION = {
  user: GUEST_USER,
  access_token: 'guest-token',
  refresh_token: 'guest-refresh',
};

export const authService = {
  // Sign up new user (default role: 'user')
  signup: async (name, email, password, birthdate, location, role = 'user') => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          birthdate,
          location,
          role,
        },
      },
    });

    if (error) {
      throw new Error(error.message);
    }

    return {
      user: data.user,
      session: data.session,
      message: 'Signup successful! Please check your email for verification.',
    };
  },

  // Login user
  login: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new Error(error.message);
    }

    return {
      user: data.user,
      session: data.session,
    };
  },

  // Logout user
  logout: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
  },

  // Resend verification email
  resendVerification: async (email) => {
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
    });

    if (error) {
      throw new Error(error.message);
    }

    return { message: 'Verification email resent successfully!' };
  },

  // Get current session
  getSession: async () => {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      throw new Error(error.message);
    }
    return data.session;
  },

  // Get current user
  getCurrentUser: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      return null;
    }
    return data.user;
  },

  // Check if user is authenticated
  isAuthenticated: async () => {
    const session = await authService.getSession();
    return !!session;
  },

  // Get user role from metadata
  getUserRole: async () => {
    const user = await authService.getCurrentUser();
    return user?.user_metadata?.role || 'user';
  },

  // Check if user is admin
  isAdmin: async () => {
    const role = await authService.getUserRole();
    return role === 'admin';
  },

  // Subscribe to auth state changes
  onAuthStateChange: (callback) => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      callback(event, session);
    });
    return data.subscription;
  },

  // Guest login - bypass standard auth
  loginAsGuest: () => {
    // Store guest session in localStorage
    localStorage.setItem('guestSession', JSON.stringify(GUEST_SESSION));
    return {
      user: GUEST_USER,
      session: GUEST_SESSION,
    };
  },

  // Check if current user is a guest
  isGuest: () => {
    const guestSession = localStorage.getItem('guestSession');
    return !!guestSession;
  },

  // Get guest session
  getGuestSession: () => {
    const guestSession = localStorage.getItem('guestSession');
    return guestSession ? JSON.parse(guestSession) : null;
  },

  // Logout guest
  logoutGuest: () => {
    localStorage.removeItem('guestSession');
  },

  // Check if user is authenticated (either real user or guest)
  isAuthenticatedOrGuest: () => {
    const guestSession = localStorage.getItem('guestSession');
    if (guestSession) return true;
    // Also check for real auth session
    return authService.isAuthenticated();
  },

  // Get current user (real or guest)
  getCurrentUserOrGuest: async () => {
    // Check for guest first
    const guestSession = localStorage.getItem('guestSession');
    if (guestSession) {
      return GUEST_USER;
    }
    // Otherwise get real user
    return await authService.getCurrentUser();
  },

  // Get user role (handles guests)
  getUserRoleWithGuest: async () => {
    const guestSession = localStorage.getItem('guestSession');
    if (guestSession) {
      return 'guest';
    }
    return await authService.getUserRole();
  },

  // Enhanced logout that handles both real and guest sessions
  logout: async () => {
    // Clear guest session if exists
    localStorage.removeItem('guestSession');
    // Then sign out from Supabase
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
  },

  // Enhanced getSession that includes guest sessions
  getSessionWithGuest: async () => {
    // Check for guest session first
    const guestSession = localStorage.getItem('guestSession');
    if (guestSession) {
      return JSON.parse(guestSession);
    }
    // Otherwise get real session
    return await authService.getSession();
  },
};

export default authService;
