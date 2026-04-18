import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  MapPin, Calendar, Users, ArrowRight, Heart, 
  Ticket, Clock, Loader2, AlertCircle, Star, 
  Package, Trash2, ExternalLink, CheckCircle
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { fontHeading } from '../styles/theme';
import { authService } from '../services/authService';
import { bookingService } from '../services/bookingService';
import favoritesService from '../services/favoritesService';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('bookings');

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Check if user is authenticated
        const currentUser = await authService.getCurrentUser();
        if (!currentUser) {
          navigate('/login');
          return;
        }
        setUser(currentUser);

        // Fetch bookings and favorites in parallel
        const [bookingsData, favoritesData] = await Promise.all([
          bookingService.getUserBookings(currentUser.id),
          favoritesService.getUserFavorites(currentUser.id)
        ]);

        setBookings(bookingsData || []);
        setFavorites(favoritesData || []);
      } catch (err) {
        console.error('Error loading dashboard:', err);
        setError('Failed to load your dashboard. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [navigate]);

  const handleRemoveFavorite = async (destinationId) => {
    try {
      await favoritesService.removeFromFavorites(user.id, destinationId);
      setFavorites(prev => prev.filter(f => f.destination_id !== destinationId));
    } catch (err) {
      console.error('Error removing favorite:', err);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    
    try {
      await bookingService.cancelBooking(bookingId);
      setBookings(prev => prev.map(b => 
        b.id === bookingId ? { ...b, status: 'cancelled' } : b
      ));
    } catch (err) {
      console.error('Error cancelling booking:', err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-stone-100 text-stone-700';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50">
        <Navbar forceScrolled />
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-10 h-10 animate-spin text-green-600" />
          <span className="ml-3 text-stone-600">Loading your dashboard...</span>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar forceScrolled />
      
      <div className="pt-28 pb-16 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-3xl md:text-4xl font-bold text-stone-900 mb-2 ${fontHeading}`}>
            Welcome back, {user?.user_metadata?.full_name || 'Traveler'}
          </h1>
          <p className="text-stone-500">
            Manage your bookings and saved destinations
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-stone-500 text-sm">Active Bookings</p>
                <p className={`text-3xl font-bold text-stone-900 ${fontHeading}`}>
                  {bookings.filter(b => b.status !== 'cancelled').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Ticket className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-stone-500 text-sm">Saved Destinations</p>
                <p className={`text-3xl font-bold text-stone-900 ${fontHeading}`}>
                  {favorites.length}
                </p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-stone-500 text-sm">Total Trips</p>
                <p className={`text-3xl font-bold text-stone-900 ${fontHeading}`}>
                  {bookings.length}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-6 border-b border-stone-200">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`pb-4 px-4 font-semibold transition-colors ${
              activeTab === 'bookings' 
                ? 'text-green-700 border-b-2 border-green-700' 
                : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            <Ticket className="w-5 h-5 inline mr-2" />
            My Bookings
          </button>
          <button
            onClick={() => setActiveTab('favorites')}
            className={`pb-4 px-4 font-semibold transition-colors ${
              activeTab === 'favorites' 
                ? 'text-green-700 border-b-2 border-green-700' 
                : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            <Heart className="w-5 h-5 inline mr-2" />
            Saved Destinations
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-700">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div>
            {bookings.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
                <Package className="w-16 h-16 mx-auto mb-4 text-stone-300" />
                <h3 className={`text-xl font-bold text-stone-800 mb-2 ${fontHeading}`}>
                  No bookings yet
                </h3>
                <p className="text-stone-500 mb-6">
                  Start exploring and book your first Ethiopian adventure
                </p>
                <Button onClick={() => navigate('/destinations')} className="bg-green-700 hover:bg-green-800">
                  Explore Destinations
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bookings.map(booking => (
                  <div 
                    key={booking.id} 
                    className="bg-white rounded-xl p-6 shadow-sm border border-stone-200 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className={`text-lg font-bold text-stone-900 ${fontHeading}`}>
                          {booking.destination_name || booking.tour_name || 'Trip Booking'}
                        </h3>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-2 ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className={`text-xl font-bold text-green-700 ${fontHeading}`}>
                          ${booking.total_price}
                        </p>
                        <p className="text-stone-400 text-sm">total</p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-3 text-stone-600">
                        <Calendar className="w-4 h-4 text-stone-400" />
                        <span>
                          {booking.booking_date || booking.travel_date 
                            ? new Date(booking.booking_date || booking.travel_date).toLocaleDateString('en-US', {
                                month: 'long',
                                day: 'numeric',
                                year: 'numeric'
                              })
                            : 'Date TBD'
                          }
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-stone-600">
                        <Users className="w-4 h-4 text-stone-400" />
                        <span>{booking.travelers} travelers</span>
                      </div>
                      {booking.created_at && (
                        <div className="flex items-center gap-3 text-stone-600">
                          <Clock className="w-4 h-4 text-stone-400" />
                          <span>Booked {new Date(booking.created_at).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2 pt-4 border-t border-stone-100">
                      {booking.destination_id && (
                        <Link 
                          to={`/destinations/${booking.destination_id}`}
                          className="flex-1"
                        >
                          <Button variant="outline" className="w-full">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View Destination
                          </Button>
                        </Link>
                      )}
                      {booking.status !== 'cancelled' && (
                        <Button 
                          variant="outline" 
                          className="text-red-600 hover:bg-red-50"
                          onClick={() => handleCancelBooking(booking.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Favorites Tab */}
        {activeTab === 'favorites' && (
          <div>
            {favorites.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
                <Heart className="w-16 h-16 mx-auto mb-4 text-stone-300" />
                <h3 className={`text-xl font-bold text-stone-800 mb-2 ${fontHeading}`}>
                  No saved destinations
                </h3>
                <p className="text-stone-500 mb-6">
                  Save destinations to your wishlist for quick access
                </p>
                <Button onClick={() => navigate('/destinations')} className="bg-green-700 hover:bg-green-800">
                  Browse Destinations
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map(favorite => {
                  const dest = favorite.destinations || {};
                  return (
                    <div 
                      key={favorite.id} 
                      className="bg-white rounded-xl overflow-hidden shadow-sm border border-stone-200 hover:shadow-md transition-shadow"
                    >
                      <div className="relative h-48">
                        <img 
                          src={dest.image || '/placeholder.jpg'} 
                          alt={dest.name}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.src = '/placeholder.jpg'; }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <button
                          onClick={() => handleRemoveFavorite(dest.id)}
                          className="absolute top-4 right-4 w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                        <div className="absolute bottom-4 left-4 text-white">
                          <h3 className={`text-lg font-bold ${fontHeading}`}>{dest.name}</h3>
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="w-4 h-4" />
                            {dest.location}
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold text-stone-700">{dest.rating}</span>
                            <span className="text-stone-400 text-sm">({dest.reviews})</span>
                          </div>
                          <span className="font-bold text-green-700">{dest.price}</span>
                        </div>
                        
                        <Link to={`/destinations/${dest.id}`}>
                          <Button variant="outline" className="w-full">
                            View Details
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
