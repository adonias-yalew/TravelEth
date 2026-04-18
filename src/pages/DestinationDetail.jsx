import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MapPin, Star, Clock, ArrowLeft, ArrowRight, Calendar, Users, Check, Loader2, AlertCircle, Minus, Plus } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { fontHeading } from '../styles/theme';
import destinationService from '../services/destinationService';
import { bookingService } from '../services/bookingService';
import { authService } from '../services/authService';
import FavoriteButton from '../components/FavoriteButton';

// Fallback data for offline mode
const FALLBACK_DESTINATIONS = [
  {
    id: 1, name: 'Lalibela', region: 'Northern',
    location: 'Amhara Region', category: 'Heritage',
    rating: 4.9, reviews: 2841, duration: '2–3 days',
    price: '$299',
    description: 'A holy city renowned for its 11 monolithic rock-hewn churches carved in the 12th century — a UNESCO World Heritage marvel.',
    highlights: ['Rock-Hewn Churches', 'Bete Giyorgis', 'Pilgrimage Site', 'UNESCO Heritage'],
    image: '/lalibela.jpg',
    tag: 'Most Visited',
    tagColor: 'bg-green-600',
    fullDescription: `Lalibela is one of Ethiopia's holiest cities and a center of pilgrimage for much of the country. The 11 medieval monolithic cave churches of this 13th-century 'New Jerusalem' are situated in a mountainous region in the heart of Ethiopia near a traditional village with circular-shaped dwellings. They were built during the reign of King Lalibela, who sought to create a new Jerusalem after Muslim conquests halted Christian pilgrimages to the Holy Land.

The churches are built from solid rock, and each is unique in design and architecture. The most famous is the cross-shaped Bete Giyorgis (Church of St. George), which is considered the most elegant and majestic of all. Pilgrims in white robes perform rituals that have remained unchanged for centuries, creating an otherworldly atmosphere that transports visitors back in time.`
  },
  {
    id: 2, name: 'Simien Mountains', region: 'Northern',
    location: 'Gondar, Amhara', category: 'Nature',
    rating: 4.8, reviews: 1932, duration: '3–5 days',
    price: '$349',
    description: 'Dramatic highland plateaus cut by vast valleys and sharp peaks, home to the Gelada baboon and Ethiopian wolf.',
    highlights: ['Ras Dashen Peak', 'Gelada Baboons', 'Scenic Trekking', 'UNESCO Park'],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg/1280px-Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg',
    tag: 'Trekkers Pick',
    tagColor: 'bg-blue-600',
    fullDescription: `The Simien Mountains National Park is a UNESCO World Heritage Site that offers some of the most dramatic scenery in Africa. The park features massive erosion-formed plateaus, deep valleys, and jagged peaks. The highest point is Ras Dashen at 4,550 meters, the fourth highest mountain in Africa.

The park is famous for its endemic wildlife, including the Gelada baboon (known as the bleeding heart baboon for its distinctive red chest patch), the Ethiopian wolf (one of the rarest canids in the world), and the Walia ibex. Trekking routes range from day hikes to multi-day expeditions, with stunning views at every turn.`
  },
  {
    id: 3, name: 'Danakil Depression', region: 'Eastern',
    location: 'Afar Region', category: 'Nature',
    rating: 4.7, reviews: 1205, duration: '2–3 days',
    price: '$499',
    description: "One of Earth's most extreme landscapes — alien lava lakes, sulfuric hot springs, and crystalline salt plains.",
    highlights: ['Erta Ale Volcano', 'Dallol Springs', 'Salt Flats', 'Extreme Adventure'],
    image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=700&q=80',
    tag: 'Extreme',
    tagColor: 'bg-red-600',
    fullDescription: `The Danakil Depression is one of the lowest, hottest, and most inhospitable places on Earth. Sitting at 100 meters below sea level, it features an otherworldly landscape of active volcanoes, sulfur springs, salt flats, and colorful mineral deposits.

Erta Ale is a continuously active basaltic shield volcano with one of the world's few permanent lava lakes. The Dallol hydrothermal field displays a kaleidoscope of colors from iron oxides, sulfur, and salt deposits. Ancient salt caravans still cross the desert, a tradition unchanged for thousands of years.`
  }
];

export default function DestinationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  
  // Booking form state
  const [bookingDate, setBookingDate] = useState('');
  const [travelers, setTravelers] = useState(2);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState('');

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await destinationService.getDestinationById(id);
        setDestination(data);
      } catch (err) {
        console.warn('Failed to fetch from database, using fallback:', err);
        const fallback = FALLBACK_DESTINATIONS.find(d => d.id === parseInt(id));
        if (fallback) {
          setDestination(fallback);
        } else {
          setError('Destination not found');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDestination();
    
    // Get current user
    const loadUser = async () => {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
    };
    loadUser();
  }, [id]);
  
  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    
    setIsBooking(true);
    setBookingError('');
    
    try {
      const bookingData = {
        user_id: user.id,
        destination_id: destination.id,
        destination_name: destination.name,
        booking_date: bookingDate,
        travelers: travelers,
        total_price: parseInt(destination.price.replace(/[^0-9]/g, '')) * travelers,
        status: 'pending',
        type: 'destination'
      };
      
      await bookingService.createBooking(bookingData);
      setBookingSuccess(true);
    } catch (err) {
      setBookingError(err.message || 'Failed to create booking. Please try again.');
    } finally {
      setIsBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50">
        <Navbar forceScrolled />
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-10 h-10 animate-spin text-green-600" />
          <span className="ml-3 text-stone-600 text-lg">Loading destination...</span>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="min-h-screen bg-stone-50">
        <Navbar forceScrolled />
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
          <AlertCircle className="w-16 h-16 text-red-400 mb-4" />
          <h2 className="text-2xl font-bold text-stone-800 mb-2">Destination Not Found</h2>
          <p className="text-stone-500 mb-6">The destination you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/destinations')} className={fontHeading}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Destinations
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const {
    name,
    location,
    category,
    rating,
    reviews,
    duration,
    price,
    description,
    fullDescription,
    highlights,
    image,
    tag,
    tagColor
  } = destination;

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar forceScrolled />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px]">
        <div className="absolute inset-0">
          <img src={image} alt={name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        </div>

        <div className="absolute top-24 left-4 md:left-8 lg:left-16 z-10">
          <Button
            onClick={() => navigate('/destinations')}
            variant="outline"
            className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
        
        {/* Favorite Button */}
        <div className="absolute top-24 right-4 md:right-8 lg:right-16 z-10">
          <FavoriteButton destinationId={destination.id} size="md" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 lg:p-16 text-white">
          <div className="flex items-center gap-3 mb-4">
            <span className={`${tagColor} px-3 py-1 rounded-full text-sm font-bold`}>
              {tag}
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
              {category}
            </span>
          </div>

          <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-4 ${fontHeading}`}>
            {name}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-yellow-400" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="font-bold">{rating}</span>
              <span className="text-white/70">({(reviews || 0).toLocaleString()} reviews)</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-green-400" />
              <span>{duration}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 px-4 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-stone-100">
              <h2 className={`text-2xl font-bold text-stone-900 mb-4 ${fontHeading}`}>
                About {name}
              </h2>
              <p className="text-stone-600 leading-relaxed text-lg">
                {fullDescription || description}
              </p>
            </div>

            {/* Highlights */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-stone-100">
              <h2 className={`text-2xl font-bold text-stone-900 mb-4 ${fontHeading}`}>
                Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(highlights || []).map((highlight, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-stone-50 rounded-xl">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-stone-700 font-medium">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-stone-100">
              <h2 className={`text-2xl font-bold text-stone-900 mb-4 ${fontHeading}`}>
                What to Expect
              </h2>
              <div className="space-y-4 text-stone-600">
                <p>
                  Experience the best of Ethiopian hospitality while exploring {name}. Our expert guides will ensure you have an unforgettable journey, sharing local insights and stories that bring this destination to life.
                </p>
                <p>
                  This {duration.toLowerCase()} tour includes accommodation, meals, transportation, and all entrance fees. Perfect for travelers seeking an authentic {category.toLowerCase()} experience.
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar - Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-stone-100 sticky top-24">
              {bookingSuccess ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className={`text-xl font-bold text-stone-800 mb-2 ${fontHeading}`}>Booking Confirmed!</h3>
                  <p className="text-stone-600 mb-4">We'll contact you shortly to confirm your trip.</p>
                  <Button onClick={() => navigate('/destinations')} variant="outline" className="w-full">
                    Browse More Destinations
                  </Button>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <p className="text-stone-500 text-sm mb-1">Starting from</p>
                    <p className={`text-4xl font-bold text-green-700 ${fontHeading}`}>{price}</p>
                    <p className="text-stone-400 text-sm">per person</p>
                  </div>
                  
                  <form onSubmit={handleBooking} className="space-y-4">
                    {/* Date Selection */}
                    <div>
                      <Label className="text-stone-700 flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Select Date
                      </Label>
                      <Input
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        required
                        className="mt-1"
                      />
                    </div>
                    
                    {/* Travelers */}
                    <div>
                      <Label className="text-stone-700 flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Travelers
                      </Label>
                      <div className="flex items-center gap-3 mt-1">
                        <button
                          type="button"
                          onClick={() => setTravelers(Math.max(1, travelers - 1))}
                          className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-xl font-bold text-stone-800 w-8 text-center">{travelers}</span>
                        <button
                          type="button"
                          onClick={() => setTravelers(Math.min(12, travelers + 1))}
                          className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    {/* Price Summary */}
                    <div className="py-3 border-t border-b border-stone-200">
                      <div className="flex justify-between items-center">
                        <span className="text-stone-600">Total</span>
                        <span className={`text-xl font-bold text-green-700 ${fontHeading}`}>
                          ${parseInt(price.replace(/[^0-9]/g, '')) * travelers}
                        </span>
                      </div>
                    </div>
                    
                    {bookingError && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                        {bookingError}
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={isBooking || !bookingDate}
                      className={`w-full py-4 text-lg font-bold rounded-xl bg-green-700 hover:bg-green-800 text-white ${fontHeading}`}
                    >
                      {isBooking ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          Book Now
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </>
                      )}
                    </Button>
                  </form>

                  <p className="text-center text-stone-400 text-sm mt-4">
                    Free cancellation up to 48 hours before
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Destinations */}
      <section className="py-12 px-4 md:px-8 lg:px-16 bg-stone-100">
        <h2 className={`text-2xl font-bold text-stone-900 mb-6 ${fontHeading}`}>
          More Destinations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FALLBACK_DESTINATIONS.filter(d => d.id !== parseInt(id)).slice(0, 3).map(dest => (
            <Link
              key={dest.id}
              to={`/destinations/${dest.id}`}
              className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 no-underline"
            >
              <div className="relative h-48">
                <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className={`text-lg font-bold ${fontHeading}`}>{dest.name}</h3>
                  <p className="text-sm text-white/80">{dest.location}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
