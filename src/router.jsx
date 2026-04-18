import { createBrowserRouter, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Verify from './pages/Verify';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import TourismLanding from './pages/TourismLanding';
import Tours from './pages/Tours';
import Gallery from './pages/Gallery';
import Destinations from './pages/Destinations';
import DestinationDetail from './pages/DestinationDetail';
import AdminDestinations from './pages/AdminDestinations';
import AdminTours from './pages/AdminTours';
import AdminDashboard from './pages/AdminDashboard';
import Dashboard from './pages/Dashboard';
import Culture from './pages/Culture';
import Contact from './pages/Contact';
import BookTour from './pages/BookTour';
import Weather from './pages/Weather';
import ProtectedRoute from './components/ProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/signup',
    element: <Signup />,
  },
  {
    path: '/verify',
    element: <Verify />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPassword />,
  },
  {
    path: '/reset-password',
    element: <ResetPassword />,
  },
  {
    path: '/tourism',
    element: <TourismLanding />,
  },
  {
    path: '/tours',
    element: <Tours />,
  },
  {
    path: '/book-tour',
    element: <BookTour />,
  },
  {
    path: '/gallery',
    element: <Gallery />,
  },
  {
    path: '/destinations',
    element: <Destinations />,
  },
  {
    path: '/destinations/:id',
    element: <DestinationDetail />,
  },
  {
    path: '/admin/*',
    element: (
      <AdminProtectedRoute>
        <AdminDashboard />
      </AdminProtectedRoute>
    ),
  },
  {
    path: '/culture',
    element: <Culture />,
  },
  {
    path: '/contact',
    element: <Contact />,
  },
  {
    path: '/weather',
    element: <Weather />,
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
]);

export default router;
