import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  Calendar, Users, User, Mail, Phone, MapPin, 
  Clock, Check, AlertCircle, ArrowLeft, CreditCard,
  ChevronDown, Plus, Minus
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { bookingService } from '../services/bookingService';
import { authService } from '../services/authService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const fontHeading = "font-['Urbanist',system-ui,-apple-system,sans-serif]";

const ALL_TOURS = [
  {
    id: 1,
    name: 'Historic Northern Circuit',
    duration: '7 Days / 6 Nights',
    days: 7,
    price: 1299,
    difficulty: 'Easy',
    groupSize: '2–12',
    category: 'Heritage',
    image: '/lalibela.jpg',
    description: 'The classic Ethiopian journey tracing the ancient kingdoms of the north.',
  },
  {
    id: 2,
    name: 'Simien Mountains Trek',
    duration: '5 Days / 4 Nights',
    days: 5,
    price: 899,
    difficulty: 'Moderate',
    groupSize: '2–8',
    category: 'Adventure',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg/1280px-Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg',
    description: 'Trek across the dramatic rooftop of Africa.',
  },
  {
    id: 3,
    name: 'Danakil Extreme Expedition',
    duration: '4 Days / 3 Nights',
    days: 4,
    price: 1499,
    difficulty: 'Challenging',
    groupSize: '4–10',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=700&q=80',
    description: "Descend into the hottest place on Earth.",
  },
  {
    id: 4,
    name: 'Omo Valley Tribal Journey',
    duration: '10 Days / 9 Nights',
    days: 10,
    price: 2299,
    difficulty: 'Easy',
    groupSize: '4–12',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=700&q=80',
    description: "Immerse in the living cultures of the Omo Valley.",
  },
  {
    id: 5,
    name: 'Ethiopian Coffee Trail',
    duration: '5 Days / 4 Nights',
    days: 5,
    price: 799,
    difficulty: 'Easy',
    groupSize: '2–10',
    category: 'Culture',
    image: '/bunacermony.jpg',
    description: "Trace coffee from its birthplace in the Kaffa highlands.",
  },
  {
    id: 6,
    name: 'Bale Mountains Wildlife Safari',
    duration: '6 Days / 5 Nights',
    days: 6,
    price: 1099,
    difficulty: 'Moderate',
    groupSize: '2–8',
    category: 'Wildlife',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=700&q=80',
    description: "Africa's most important highland ecosystem.",
  },
];

const BookTour = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const tourIdFromUrl = searchParams.get('tour');

  const [user, setUser] = useState(null);
  const [selectedTour, setSelectedTour] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const [formData, setFormData] = useState({
    tour_id: '',
    tour_name: '',
    full_name: '',
    email: '',
    phone: '',
    travel_date: '',
    travelers: 2,
    special_requests: '',
    accommodation_preference: 'standard',
    payment_method: 'card',
  });

  useEffect(() => {
    // Get current user
    const loadUser = async () => {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
      if (currentUser) {
        setFormData(prev => ({
          ...prev,
          full_name: currentUser.user_metadata?.full_name || '',
          email: currentUser.email || ''
        }));
      }
    };
    loadUser();
  }, []);

  useEffect(() => {
    // Set tour from URL param
    if (tourIdFromUrl) {
      const tour = ALL_TOURS.find(t => t.id === parseInt(tourIdFromUrl));
      if (tour) {
        setSelectedTour(tour);
        setFormData(prev => ({
          ...prev,
          tour_id: tour.id,
          tour_name: tour.name
        }));
      }
    }
  }, [tourIdFromUrl]);

  const handleTourSelect = (tour) => {
    setSelectedTour(tour);
    setFormData(prev => ({
      ...prev,
      tour_id: tour.id,
      tour_name: tour.name
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTravelersChange = (delta) => {
    setFormData(prev => ({
      ...prev,
      travelers: Math.max(1, Math.min(12, prev.travelers + delta))
    }));
  };

  const calculateTotal = () => {
    if (!selectedTour) return 0;
    return selectedTour.price * formData.travelers;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const bookingData = {
        user_id: user?.id || null,
        ...formData,
        total_price: calculateTotal(),
        status: 'pending'
      };

      await bookingService.createBooking(bookingData);
      setSubmitSuccess(true);
      
      // Reset form after success
      setTimeout(() => {
        navigate('/tours');
      }, 3000);
    } catch (error) {
      setSubmitError(error.message || 'Failed to create booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-stone-50">
        <Navbar forceScrolled />
        <div className="pt-32 pb-20 px-4 md:px-8 lg:px-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" strokeWidth={2} />
            </div>
            <h1 className={`text-3xl md:text-4xl font-bold text-stone-800 mb-4 ${fontHeading}`}>
              Booking Confirmed!
            </h1>
            <p className="text-stone-600 text-lg mb-8">
              Thank you for booking with Travel-Eth. We have received your request and will contact you shortly to confirm your tour.
            </p>
            <Button
              onClick={() => navigate('/tours')}
              variant="default"
              className={`px-8 py-3 rounded-full font-semibold ${fontHeading}`}
            >
              Back to Tours
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar forceScrolled />
      
      <div className="pt-24 pb-20">
        {/* Header */}
        <div className="px-4 md:px-8 lg:px-16 mb-8">
          <button
            onClick={() => navigate('/tours')}
            className="flex items-center space-x-2 text-stone-600 hover:text-green-700 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className={`font-bold ${fontHeading}`}>Back to Tours</span>
          </button>
          <h1 className={`text-3xl md:text-4xl font-bold text-stone-800 ${fontHeading}`}>
            Book Your Ethiopian Adventure
          </h1>
          <p className="text-stone-600 mt-2">
            Fill in the details below to reserve your spot on an unforgettable journey.
          </p>
        </div>

        <div className="px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Tour Selection */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200">
                  <h2 className={`text-xl font-bold text-stone-800 mb-4 flex items-center ${fontHeading}`}>
                    <MapPin className="w-5 h-5 mr-2 text-green-600" />
                    Select Your Tour
                  </h2>
                  
                  {!selectedTour ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {ALL_TOURS.map(tour => (
                        <button
                          key={tour.id}
                          type="button"
                          onClick={() => handleTourSelect(tour)}
                          className="text-left p-4 rounded-xl border-2 border-stone-200 hover:border-green-500 transition-colors"
                        >
                          <img 
                            src={tour.image} 
                            alt={tour.name}
                            className="w-full h-32 object-cover rounded-lg mb-3"
                          />
                          <h3 className={`font-bold text-stone-800 ${fontHeading}`}>{tour.name}</h3>
                          <p className="text-sm text-stone-500">{tour.duration} • ${tour.price}/person</p>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="relative">
                      <img 
                        src={selectedTour.image} 
                        alt={selectedTour.name}
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent rounded-xl" />
                      <div className="absolute bottom-4 left-4 text-white">
                        <h3 className={`text-xl font-bold ${fontHeading}`}>{selectedTour.name}</h3>
                        <p className="text-sm opacity-90">{selectedTour.duration} • {selectedTour.category}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedTour(null)}
                        className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm hover:bg-white/30 transition-colors"
                      >
                        Change
                      </button>
                    </div>
                  )}
                </div>

                {/* Personal Information */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200">
                  <h2 className={`text-xl font-bold text-stone-800 mb-4 flex items-center ${fontHeading}`}>
                    <User className="w-5 h-5 mr-2 text-green-600" />
                    Personal Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-stone-700">Full Name</Label>
                      <Input
                        type="text"
                        name="full_name"
                        value={formData.full_name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <Label className="text-stone-700">Email</Label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <Label className="text-stone-700">Phone Number</Label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+1 234 567 8900"
                      />
                    </div>
                    <div>
                      <Label className="text-stone-700">Preferred Travel Date</Label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                        <Input
                          type="date"
                          name="travel_date"
                          value={formData.travel_date}
                          onChange={handleChange}
                          required
                          min={new Date().toISOString().split('T')[0]}
                          className="pl-12"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Travel Details */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200">
                  <h2 className={`text-xl font-bold text-stone-800 mb-4 flex items-center ${fontHeading}`}>
                    <Users className="w-5 h-5 mr-2 text-green-600" />
                    Travel Details
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Number of Travelers</label>
                      <div className="flex items-center space-x-4">
                        <button
                          type="button"
                          onClick={() => handleTravelersChange(-1)}
                          className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-5 h-5" />
                        </button>
                        <span className="text-2xl font-bold text-stone-800 w-12 text-center">{formData.travelers}</span>
                        <button
                          type="button"
                          onClick={() => handleTravelersChange(1)}
                          className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Accommodation Preference</label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {['budget', 'standard', 'luxury'].map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, accommodation_preference: type }))}
                            className={`p-3 rounded-xl border-2 text-center transition-colors capitalize ${
                              formData.accommodation_preference === type
                                ? 'border-green-500 bg-green-50 text-green-700'
                                : 'border-stone-200 hover:border-stone-300'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Payment Method</label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          { id: 'card', label: 'Credit Card', icon: CreditCard },
                          { id: 'bank', label: 'Bank Transfer', icon: ArrowLeft },
                          { id: 'paypal', label: 'PayPal', icon: CreditCard },
                        ].map(({ id, label, icon: Icon }) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, payment_method: id }))}
                            className={`p-3 rounded-xl border-2 flex items-center justify-center space-x-2 transition-colors ${
                              formData.payment_method === id
                                ? 'border-green-500 bg-green-50 text-green-700'
                                : 'border-stone-200 hover:border-stone-300'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                            <span>{label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label className="text-stone-700">Special Requests (Optional)</Label>
                      <Textarea
                        name="special_requests"
                        value={formData.special_requests}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Any dietary requirements, accessibility needs, or special occasions..."
                      />
                    </div>
                  </div>
                </div>

                {submitError && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center space-x-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <p className="text-red-700">{submitError}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={!selectedTour || isSubmitting}
                  variant="gradient"
                  className="w-full py-4 text-lg"
                >
                  {isSubmitting ? 'Processing...' : 'Complete Booking'}
                </Button>
              </form>
            </div>

            {/* Sidebar Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 sticky top-24">
                <h2 className={`text-xl font-bold text-stone-800 mb-4 ${fontHeading}`}>Booking Summary</h2>
                
                {selectedTour ? (
                  <>
                    <div className="flex items-start space-x-3 mb-4">
                      <img 
                        src={selectedTour.image} 
                        alt={selectedTour.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div>
                        <h3 className={`font-bold text-stone-800 ${fontHeading}`}>{selectedTour.name}</h3>
                        <p className="text-sm text-stone-500">{selectedTour.duration}</p>
                      </div>
                    </div>

                    <div className="space-y-3 py-4 border-t border-b border-stone-200">
                      <div className="flex justify-between text-stone-600">
                        <span>Price per person</span>
                        <span>${selectedTour.price}</span>
                      </div>
                      <div className="flex justify-between text-stone-600">
                        <span>Travelers</span>
                        <span>{formData.travelers}</span>
                      </div>
                      <div className="flex justify-between text-stone-600">
                        <span>Accommodation</span>
                        <span className="capitalize">{formData.accommodation_preference}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4">
                      <span className={`text-lg font-bold text-stone-800 ${fontHeading}`}>Total</span>
                      <span className={`text-2xl font-bold text-green-700 ${fontHeading}`}>${calculateTotal().toLocaleString()}</span>
                    </div>

                    <div className="mt-4 p-3 bg-green-50 rounded-lg">
                      <p className="text-sm text-green-700">
                        <Clock className="w-4 h-4 inline mr-1" />
                        Your booking will be confirmed within 24 hours.
                      </p>
                    </div>
                  </>
                ) : (
                  <p className="text-stone-500 text-center py-8">Please select a tour to see pricing.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BookTour;
