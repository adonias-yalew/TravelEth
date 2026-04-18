import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Globe, Menu, X, ChevronDown, User, Shield, MapPin, Compass, Image, Cloud, LogOut } from "lucide-react";
import { authService } from "../services/authService";

// Simple links for all users (Contact will be added last)
const SIMPLE_LINKS = [
  { label: "Home", to: "/tourism" },
];

// Destinations dropdown items
const DESTINATIONS_ITEMS = [
  { label: "Destinations", to: "/destinations", icon: MapPin, description: "Explore all destinations" },
  { label: "Tours", to: "/tours", icon: Compass, description: "Browse available tours" },
];

// Explore dropdown items
const EXPLORE_ITEMS = [
  { label: "Culture", to: "/culture", icon: Compass, description: "Ethiopian traditions" },
  { label: "Gallery", to: "/gallery", icon: Image, description: "Photo gallery" },
  { label: "Weather", to: "/weather", icon: Cloud, description: "Check the forecast" },
];

// Admin-only links
const ADMIN_ONLY_LINKS = [
  { label: "Admin Dashboard", to: "/admin", icon: true },
];

const heading = { fontFamily: "var(--font-heading)" };

const Navbar = ({ forceScrolled = false }) => {
  const [isScrolled, setIsScrolled] = useState(forceScrolled);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (forceScrolled) return;
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [forceScrolled]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Check user role
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    const checkUserRole = async () => {
      // Check for guest session
      if (authService.isGuest()) {
        setIsAuthenticated(true);
        setIsGuest(true);
        setIsAdmin(false);
        return;
      }

      const user = await authService.getCurrentUser();
      setIsAuthenticated(!!user);
      setIsGuest(false);
      if (user) {
        const role = user.user_metadata?.role || 'user';
        setIsAdmin(role === 'admin');
      }
    };
    checkUserRole();
  }, [location.pathname]);

  const scrolled = forceScrolled || isScrolled;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/97 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="w-full px-4 md:px-8 lg:px-16">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/tourism"
            className="flex items-center space-x-2 no-underline"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-700 via-yellow-500 to-red-600 flex items-center justify-center shadow-sm flex-shrink-0">
              <Globe className="w-5 h-5 text-white" strokeWidth={1.5} />
            </div>
            <span
              className={`text-xl font-bold tracking-tight ${scrolled ? "text-stone-800" : "text-white"}`}
              style={heading}
            >
              Travel
              <span
                style={{
                  color: scrolled
                    ? "var(--ethiopian-green)"
                    : "var(--amber-gold)",
                }}
              >
                -Eth
              </span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-7">
            {/* Simple Links */}
            {SIMPLE_LINKS.map(({ label, to }) => {
              const isActive = location.pathname === to || location.pathname.startsWith(to + '/');
              return (
                <Link
                  key={label}
                  to={to}
                  className={`relative flex items-center space-x-1 text-sm font-semibold tracking-wide transition-colors duration-300 group py-2 no-underline ${
                    scrolled
                      ? isActive
                        ? "text-green-700"
                        : "text-stone-600 hover:text-green-700"
                      : isActive
                        ? "text-yellow-400"
                        : "text-white/90 hover:text-white"
                  }`}
                  style={heading}
                >
                  <span>{label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    } ${scrolled ? "bg-green-700" : "bg-yellow-400"}`}
                  />
                </Link>
              );
            })}

            {/* Destinations Dropdown */}
            <div className="relative group">
              <button
                className={`relative flex items-center space-x-1 text-sm font-semibold tracking-wide transition-colors duration-300 py-2 ${
                  scrolled
                    ? location.pathname.startsWith('/destinations') || location.pathname.startsWith('/tours')
                      ? "text-green-700"
                      : "text-stone-600 hover:text-green-700"
                    : location.pathname.startsWith('/destinations') || location.pathname.startsWith('/tours')
                      ? "text-yellow-400"
                      : "text-white/90 hover:text-white"
                }`}
                style={heading}
              >
                <span>Destinations</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" strokeWidth={2} />
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-stone-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top">
                {DESTINATIONS_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      className="flex items-start gap-3 px-4 py-3 hover:bg-stone-50 transition-colors first:rounded-t-xl last:rounded-b-xl"
                    >
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-stone-900">{item.label}</p>
                        <p className="text-xs text-stone-500">{item.description}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Explore Dropdown - Only for non-admin users */}
            {!isAdmin && (
              <div className="relative group">
                <button
                  className={`relative flex items-center space-x-1 text-sm font-semibold tracking-wide transition-colors duration-300 py-2 ${
                    scrolled
                      ? location.pathname === '/culture' || location.pathname === '/gallery' || location.pathname === '/weather'
                        ? "text-green-700"
                        : "text-stone-600 hover:text-green-700"
                      : location.pathname === '/culture' || location.pathname === '/gallery' || location.pathname === '/weather'
                        ? "text-yellow-400"
                        : "text-white/90 hover:text-white"
                  }`}
                  style={heading}
                >
                  <span>Explore</span>
                  <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" strokeWidth={2} />
                </button>
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-stone-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top">
                  {EXPLORE_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.label}
                        to={item.to}
                        className="flex items-start gap-3 px-4 py-3 hover:bg-stone-50 transition-colors first:rounded-t-xl last:rounded-b-xl"
                      >
                        <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4 text-amber-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-stone-900">{item.label}</p>
                          <p className="text-xs text-stone-500">{item.description}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
            
            {/* Admin-Only Links - Hidden when on admin pages */}
            {isAdmin && !location.pathname.startsWith('/admin') && ADMIN_ONLY_LINKS.map(({ label, to, icon }) => {
              const isActive = location.pathname === to || location.pathname.startsWith(to + '/');
              return (
                <Link
                  key={label}
                  to={to}
                  className={`relative flex items-center space-x-1 text-sm font-semibold tracking-wide transition-colors duration-300 group py-2 no-underline ${
                    scrolled
                      ? isActive
                        ? "text-green-700"
                        : "text-stone-600 hover:text-green-700"
                      : isActive
                        ? "text-yellow-400"
                        : "text-white/90 hover:text-white"
                  }`}
                  style={heading}
                >
                  {icon && <Shield className="w-4 h-4 mr-1" />}
                  <span>{label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    } ${scrolled ? "bg-green-700" : "bg-yellow-400"}`}
                  />
                </Link>
              );
            })}
            
            {/* Dashboard - Simple link for logged-in users */}
            {isAuthenticated && (
              <Link
                to={isAdmin ? "/admin" : "/dashboard"}
                className={`relative flex items-center space-x-1 text-sm font-semibold tracking-wide transition-colors duration-300 group py-2 no-underline ${
                  scrolled
                    ? location.pathname === '/dashboard' || location.pathname.startsWith('/admin')
                      ? "text-green-700"
                      : "text-stone-600 hover:text-green-700"
                    : location.pathname === '/dashboard' || location.pathname.startsWith('/admin')
                      ? "text-yellow-400"
                      : "text-white/90 hover:text-white"
                }`}
                style={heading}
              >
                <span>Dashboard</span>
                <span
                  className={`absolute bottom-0 left-0 h-0.5 transition-all duration-300 ${
                    location.pathname === '/dashboard' || location.pathname.startsWith('/admin') ? "w-full" : "w-0 group-hover:w-full"
                  } ${scrolled ? "bg-green-700" : "bg-yellow-400"}`}
                />
              </Link>
            )}
            
            {/* Contact - Always last */}
            <Link
              to="/contact"
              className={`relative flex items-center space-x-1 text-sm font-semibold tracking-wide transition-colors duration-300 group py-2 no-underline ${
                scrolled
                  ? location.pathname === '/contact'
                    ? "text-green-700"
                    : "text-stone-600 hover:text-green-700"
                  : location.pathname === '/contact'
                    ? "text-yellow-400"
                    : "text-white/90 hover:text-white"
              }`}
              style={heading}
            >
              <span>Contact</span>
              <span
                className={`absolute bottom-0 left-0 h-0.5 transition-all duration-300 ${
                  location.pathname === '/contact' ? "w-full" : "w-0 group-hover:w-full"
                } ${scrolled ? "bg-green-700" : "bg-yellow-400"}`}
              />
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              to={isAdmin ? "/admin" : "/tours"}
              className="px-6 py-2.5 rounded-full font-bold text-sm text-white bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-900 transition-all duration-300 shadow-md hover:shadow-lg no-underline inline-block"
              style={heading}
            >
              {isAdmin ? "Dashboard" : "Book a Tour"}
            </Link>
            {isAuthenticated ? (
              <button
                onClick={async () => {
                  await authService.logout();
                  window.location.href = '/login';
                }}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  scrolled
                    ? "text-red-600 bg-red-50 hover:bg-red-100 border border-red-200"
                    : "text-white bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30"
                }`}
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            ) : (
              <Link
                to="/login"
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  scrolled
                    ? "text-stone-700 bg-stone-100 hover:bg-stone-200"
                    : "text-white bg-white/20 hover:bg-white/30 backdrop-blur-sm"
                }`}
                title="Login"
              >
                <User className="w-5 h-5" />
              </Link>
            )}
          </div>

          <button
            className="lg:hidden p-2 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X
                className={`w-6 h-6 ${scrolled ? "text-stone-800" : "text-white"}`}
              />
            ) : (
              <Menu
                className={`w-6 h-6 ${scrolled ? "text-stone-800" : "text-white"}`}
              />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-3 pb-3 bg-white rounded-2xl shadow-xl border border-stone-100">
            <div className="flex flex-col px-4 py-3 space-y-1">
              {/* Simple Links */}
              {SIMPLE_LINKS.map(({ label, to }) => (
                <Link
                  key={label}
                  to={to}
                  className="block py-2.5 text-stone-700 font-semibold text-sm hover:text-green-700 border-b border-stone-100 last:border-b-0 transition-colors no-underline"
                  style={heading}
                >
                  {label}
                </Link>
              ))}

              {/* Destinations Section */}
              <div className="py-2">
                <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2 px-0.5">Destinations</p>
                {DESTINATIONS_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="flex items-center gap-3 py-2 text-stone-700 font-semibold text-sm hover:text-green-700 transition-colors"
                    style={heading}
                  >
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-green-600" />
                    </div>
                    {item.label}
                  </Link>
                ))}
              </div>

              {/* Explore Section - Only for non-admin */}
              {!isAdmin && (
                <div className="py-2 border-t border-stone-100">
                  <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2 px-0.5">Explore</p>
                  {EXPLORE_ITEMS.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      className="flex items-center gap-3 py-2 text-stone-700 font-semibold text-sm hover:text-green-700 transition-colors"
                      style={heading}
                    >
                      <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                        <item.icon className="w-4 h-4 text-amber-600" />
                      </div>
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
              
              {/* Dashboard - Simple link for logged-in users */}
              {isAuthenticated && (
                <Link
                  to={isAdmin ? "/admin" : "/dashboard"}
                  className={`block py-2.5 font-semibold text-sm hover:text-green-700 border-t border-stone-100 transition-colors no-underline ${
                    isAdmin ? 'text-green-700' : 'text-stone-700'
                  }`}
                  style={heading}
                >
                  Dashboard
                </Link>
              )}
              
              {/* Contact - Always last */}
              <Link
                to="/contact"
                className="block py-2.5 text-stone-700 font-semibold text-sm hover:text-green-700 border-t border-stone-100 transition-colors no-underline"
                style={heading}
              >
                Contact
              </Link>
              
              {/* Action Buttons - Book Tour first, then Logout/Login */}
              <Link
                to={isAdmin ? "/admin" : "/tours"}
                className="mt-3 text-center px-6 py-3 rounded-full font-bold text-sm text-white bg-gradient-to-r from-green-700 to-green-800 no-underline block w-full"
                style={heading}
              >
                {isAdmin ? "Dashboard" : "Book a Tour"}
              </Link>
              {isAuthenticated ? (
                <button
                  onClick={async () => {
                    await authService.logout();
                    window.location.href = '/login';
                  }}
                  className="mt-2 text-center px-6 py-3 rounded-full font-bold text-sm text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 no-underline block flex items-center justify-center gap-2 w-full"
                  style={heading}
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  className="mt-2 text-center px-6 py-3 rounded-full font-bold text-sm text-stone-700 bg-stone-100 hover:bg-stone-200 no-underline block flex items-center justify-center gap-2 w-full"
                  style={heading}
                >
                  <User className="w-4 h-4" />
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
