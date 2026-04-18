import { useState, useEffect } from 'react';
import { useNavigate, Routes, Route, NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, MapPin, Calendar, Users, Settings, 
  LogOut, Menu, X, TrendingUp, DollarSign, Package, 
  AlertCircle, Bell
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { authService } from '../services/authService';
import AdminDashboardHome from '../components/admin/AdminDashboardHome';
import TourManagement from '../components/admin/TourManagement';
import DestinationManagement from '../components/admin/DestinationManagement';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      const currentUser = await authService.getCurrentUser();
      if (!currentUser) {
        navigate('/login');
        return;
      }
      const role = currentUser.user_metadata?.role || 'user';
      if (role !== 'admin') {
        navigate('/dashboard');
        return;
      }
      setUser(currentUser);
    };
    checkAuth();

    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [navigate]);

  const handleLogout = async () => {
    await authService.logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/tours', label: 'Tours', icon: Calendar },
    { path: '/admin/destinations', label: 'Destinations', icon: MapPin },
    { path: '/admin/bookings', label: 'Bookings', icon: Package },
    { path: '/admin/users', label: 'Users', icon: Users },
    { path: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-stone-50 flex">
      {/* Mobile Overlay */}
      {isMobile && isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-stone-200 transform transition-transform duration-300 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-20 xl:w-64'
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-stone-200">
          <div className="w-8 h-8 bg-green-700 rounded-lg flex items-center justify-center mr-3">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <span className={`font-bold text-lg text-stone-800 transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0 lg:opacity-0 xl:opacity-100'}`}>
            Admin Panel
          </span>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin'}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${isActive 
                    ? 'bg-green-50 text-green-700 font-semibold' 
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                  }
                `}
                onClick={() => isMobile && setIsSidebarOpen(false)}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className={`transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0 lg:opacity-0 xl:opacity-100'}`}>
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-stone-200">
          <div className={`mb-4 px-4 ${isSidebarOpen ? 'block' : 'hidden xl:block'}`}>
            <p className="text-xs text-stone-400 uppercase font-semibold mb-2">Logged in as</p>
            <p className="text-sm font-medium text-stone-700 truncate">
              {user?.user_metadata?.full_name || user?.email || 'Admin'}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-stone-600 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className={`transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0 lg:opacity-0 xl:opacity-100'}`}>
              Logout
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-stone-200 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg hover:bg-stone-100 lg:hidden"
            >
              <Menu className="w-5 h-5 text-stone-600" />
            </button>
            <h1 className="text-xl font-semibold text-stone-800">
              Tourism Management
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-lg hover:bg-stone-100">
              <Bell className="w-5 h-5 text-stone-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-8 h-8 bg-green-700 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">
                {(user?.user_metadata?.full_name || user?.email || 'A')[0].toUpperCase()}
              </span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          <Routes>
            <Route path="/" element={<AdminDashboardHome />} />
            <Route path="/tours" element={<TourManagement />} />
            <Route path="/destinations" element={<DestinationManagement />} />
            <Route path="/bookings" element={<div className="text-center py-20 text-stone-500">Bookings Management Coming Soon</div>} />
            <Route path="/users" element={<div className="text-center py-20 text-stone-500">Users Management Coming Soon</div>} />
            <Route path="/settings" element={<div className="text-center py-20 text-stone-500">Settings Coming Soon</div>} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
