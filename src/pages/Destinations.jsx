import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, ArrowRight, Filter, Clock, Users, Mountain, Loader2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { fontHeading } from '../styles/theme';
import destinationService from '../services/destinationService';
import FavoriteButton from '../components/FavoriteButton';

// Fallback static data while database is not set up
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
  },
  {
    id: 4, name: 'Lake Tana', region: 'Northern',
    location: 'Bahir Dar, Amhara', category: 'Heritage',
    rating: 4.8, reviews: 1547, duration: '1–2 days',
    price: '$199',
    description: "Ethiopia's largest lake and source of the Blue Nile, dotted with ancient island monasteries holding centuries-old treasures.",
    highlights: ['Island Monasteries', 'Blue Nile Falls', 'Boat Tours', 'Ancient Art'],
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=700&q=80',
    tag: 'Serene',
    tagColor: 'bg-teal-600',
  },
  {
    id: 5, name: 'Aksum (Axum)', region: 'Northern',
    location: 'Tigray Region', category: 'Heritage',
    rating: 4.9, reviews: 2100, duration: '1–2 days',
    price: '$249',
    description: 'The ancient capital of the Aksumite Empire, home to towering stelae, underground tombs, and the legendary Ark of the Covenant.',
    highlights: ['Ancient Stelae', 'Church of Zion', 'Underground Tombs', 'Aksumite Ruins'],
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=700&q=80',
    tag: 'Ancient',
    tagColor: 'bg-amber-600',
  },
  {
    id: 6, name: 'Gondar', region: 'Northern',
    location: 'Amhara Region', category: 'Heritage',
    rating: 4.7, reviews: 1389, duration: '1–2 days',
    price: '$229',
    description: "The 'Camelot of Africa' — a walled city of medieval castles built by Emperor Fasilides in the 17th century.",
    highlights: ["Fasilides' Castle", 'Debre Birhan Church', 'Royal Enclosure', 'Fasil Ghebbi'],
    image: 'https://images.unsplash.com/photo-1549221987-25a490f65d34?w=700&q=80',
    tag: 'Royal',
    tagColor: 'bg-purple-600',
  },
  {
    id: 7, name: 'Harar', region: 'Eastern',
    location: 'Harari Region', category: 'Culture',
    rating: 4.6, reviews: 987, duration: '1–2 days',
    price: '$179',
    description: "Africa's fourth holiest Islamic city — a walled medieval town with over 80 mosques and the legendary hyena feeding ritual.",
    highlights: ['Harar Jugol Walls', 'Hyena Feeding', 'Rimbaud House', 'Old Markets'],
    image: 'https://images.unsplash.com/photo-1578926375605-eaf7559b1458?w=700&q=80',
    tag: 'Hidden Gem',
    tagColor: 'bg-orange-600',
  },
  {
    id: 8, name: 'Omo Valley', region: 'Southern',
    location: 'South Ethiopia', category: 'Culture',
    rating: 4.8, reviews: 1234, duration: '3–5 days',
    price: '$599',
    description: 'A living museum of indigenous tribes — Mursi, Hamar, Dassanach — preserving ancient traditions in one of the most biodiverse valleys on Earth.',
    highlights: ['Tribal Visits', 'Mursi Lip Plates', 'Hamar Bull Jump', 'Omo River'],
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=700&q=80',
    tag: 'Unique',
    tagColor: 'bg-rose-600',
  },
  {
    id: 9, name: 'Bale Mountains', region: 'Southern',
    location: 'Oromia Region', category: 'Nature',
    rating: 4.7, reviews: 876, duration: '2–4 days',
    price: '$329',
    description: 'A biodiversity hotspot sheltering endemic Ethiopian wolves, mountain nyala, and the stunning Sanetti Plateau above 4,000m.',
    highlights: ['Ethiopian Wolf', 'Mountain Nyala', 'Sanetti Plateau', 'Harenna Forest'],
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=700&q=80',
    tag: 'Wildlife',
    tagColor: 'bg-emerald-600',
  },
  {
    id: 10, name: 'Addis Ababa', region: 'Central',
    location: 'Capital City', category: 'City',
    rating: 4.5, reviews: 3200, duration: '1–3 days',
    price: '$99',
    description: "Africa's diplomatic capital — a vibrant, fast-growing metropolis blending ancient coffee culture, world-class museums, and Merkato bazaar.",
    highlights: ['National Museum', 'Merkato Market', 'Coffee Houses', 'Entoto Hills'],
    image: 'https://images.unsplash.com/photo-1595867818082-083862f3d630?w=700&q=80',
    tag: 'City Break',
    tagColor: 'bg-sky-600',
  },
];

const REGIONS = ['All', 'Northern', 'Southern', 'Eastern', 'Central'];
const CATEGORIES = ['All', 'Heritage', 'Nature', 'Culture', 'City'];

export default function Destinations() {
  const [activeRegion, setActiveRegion] = useState('All');
  const [activeCategory, setActiveCategory] = useState('All');
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await destinationService.getAllDestinations();
        setDestinations(data);
        setUsingFallback(false);
      } catch (err) {
        console.warn('Failed to fetch from database, using fallback data:', err);
        setDestinations(FALLBACK_DESTINATIONS);
        setUsingFallback(true);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  const filtered = destinations.filter(d =>
    (activeRegion === 'All' || d.region === activeRegion) &&
    (activeCategory === 'All' || d.category === activeCategory)
  );

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar forceScrolled />

      {/* ── Hero ── */}
      <section className="relative pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/church.jpg"
            alt="Ethiopian destinations"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/80" />
        </div>

        {/* Subtle cross-hatch pattern */}
        <div className="absolute inset-0 z-0 opacity-[0.04]"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")` }}
        />

        <div className="relative z-10 w-full px-4 md:px-8 lg:px-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-5 border border-white/20">
            <MapPin className="w-4 h-4 text-yellow-400" strokeWidth={1.5} />
            <span className="text-white/90 text-sm font-semibold font-['Urbanist',system-ui,-apple-system,sans-serif]">10 Remarkable Destinations</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 leading-tight tracking-tight font-['Urbanist',system-ui,-apple-system,sans-serif]">
            Explore Ethiopia's<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-300">
              Wonders
            </span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto font-light mb-8">
            From ancient rock-hewn churches to alien volcanic landscapes — each destination tells a story millions of years in the making.
          </p>

          {/* Stat row */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {[
              { value: `${destinations.length}+`, label: 'Destinations' },
              { value: '9', label: 'UNESCO Sites' },
              { value: '4.8★', label: 'Avg Rating' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-bold text-yellow-400 font-['Urbanist',system-ui,-apple-system,sans-serif]">{value}</div>
                <div className="text-white/60 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Filters ── */}
      <section className="bg-white border-b border-stone-200 sticky top-[60px] z-40">
        <div className="w-full px-4 md:px-8 lg:px-16 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-stone-400 uppercase tracking-wider mr-1 font-['Urbanist',system-ui,-apple-system,sans-serif]">Region</span>
              {REGIONS.map(r => (
                <Button key={r} onClick={() => setActiveRegion(r)}
                  variant={activeRegion === r ? 'default' : 'outline'}
                  size="sm"
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold ${fontHeading}`}>
                  {r}
                </Button>
              ))}
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-stone-400 uppercase tracking-wider mr-1 font-['Urbanist',system-ui,-apple-system,sans-serif]">Type</span>
              {CATEGORIES.map(c => (
                <Button key={c} onClick={() => setActiveCategory(c)}
                  variant={activeCategory === c ? 'gold' : 'outline'}
                  size="sm"
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold ${fontHeading}`}>
                  {c}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Destination Grid ── */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        {usingFallback && (
          <div className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-lg text-amber-700 text-sm">
            <p>Showing offline data. Database connection not available.</p>
          </div>
        )}

        <div className="mb-6 flex items-center justify-between">
          <p className="text-stone-500 text-sm">
            Showing <span className="font-bold text-stone-800 font-['Urbanist',system-ui,-apple-system,sans-serif]">{filtered.length}</span> destination{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="w-8 h-8 animate-spin text-green-600" />
            <span className="ml-2 text-stone-500">Loading destinations...</span>
          </div>
        ) : error ? (
          <div className="text-center py-24 text-stone-400">
            <MapPin className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium font-['Urbanist',system-ui,-apple-system,sans-serif]">Failed to load destinations</p>
            <Button onClick={() => window.location.reload()}
              size="sm"
              className={`mt-4 px-6 py-2 rounded-full text-sm font-bold ${fontHeading}`}>
              Retry
            </Button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 text-stone-400">
            <MapPin className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium font-['Urbanist',system-ui,-apple-system,sans-serif]">No destinations match your filters</p>
            <Button onClick={() => { setActiveRegion('All'); setActiveCategory('All'); }}
              size="sm"
              className={`mt-4 px-6 py-2 rounded-full text-sm font-bold ${fontHeading}`}>
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
            {filtered.map(dest => (
              <DestinationCard key={dest.id} {...dest} />
            ))}
          </div>
        )}
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 px-4 md:px-8 lg:px-16 bg-gradient-to-br from-green-800 to-green-950">
        <div className="max-w-3xl mx-auto text-center text-white">
          <div className="flex justify-center mb-4">
            <div className="flex h-1 w-20 rounded-full overflow-hidden">
              <div className="flex-1 bg-green-400" />
              <div className="flex-1 bg-yellow-400" />
              <div className="flex-1 bg-red-400" />
            </div>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight font-['Urbanist',system-ui,-apple-system,sans-serif]">
            Ready to Explore Ethiopia?
          </h2>
          <p className="text-white/70 text-lg mb-8 font-light max-w-lg mx-auto">
            Our expert guides will craft a personalized itinerary just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/tours"
              className="px-8 py-4 rounded-full font-bold text-base bg-yellow-400 text-green-900 hover:bg-yellow-300 transition-all duration-300 shadow-lg no-underline inline-flex items-center justify-center gap-2 font-['Urbanist',system-ui,-apple-system,sans-serif]">
              Browse Tour Packages
              <ArrowRight className="w-5 h-5" strokeWidth={2} />
            </Link>
            <a href="mailto:info@travel-eth.com"
              className="px-8 py-4 rounded-full font-bold text-base text-white border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all duration-300 no-underline inline-flex items-center justify-center font-['Urbanist',system-ui,-apple-system,sans-serif]">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const DestinationCard = ({ id, name, location, category, rating, reviews, duration, price, description, highlights, image, tag, tagColor }) => (
  <Link to={`/destinations/${id}`} className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 hover:-translate-y-1 no-underline">
    <div className="relative overflow-hidden h-56">
      {/* Favorite Button */}
      <div className="absolute top-4 right-4 z-20" onClick={(e) => e.stopPropagation()}>
        <FavoriteButton destinationId={id} size="sm" />
      </div>
      <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      {/* Tag */}
      <div className={`absolute top-4 left-4 ${tagColor} text-white text-xs font-bold px-3 py-1 rounded-full font-['Urbanist',system-ui,-apple-system,sans-serif]`}>
        {tag}
      </div>
      {/* Rating */}
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center space-x-1">
        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
        <span className="font-bold text-stone-800 text-xs font-['Urbanist',system-ui,-apple-system,sans-serif]">{rating}</span>
        <span className="text-stone-400 text-xs">{(reviews || 0).toLocaleString()}</span>
      </div>
      {/* Location */}
      <div className="absolute bottom-4 left-4 flex items-center gap-1 text-white/90">
        <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
        <span className="text-xs font-medium">{location}</span>
      </div>
    </div>

    <div className="p-5">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-xl font-bold text-stone-900 font-['Urbanist',system-ui,-apple-system,sans-serif]">{name}</h3>
        <div className="text-right flex-shrink-0 ml-2">
          <div className="text-base font-bold text-green-700 font-['Urbanist',system-ui,-apple-system,sans-serif]">from {price}</div>
          <div className="text-xs text-stone-400">per person</div>
        </div>
      </div>

      <p className="text-stone-500 text-sm leading-relaxed mb-4 line-clamp-2">{description}</p>

      {/* Highlights */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {(highlights || []).slice(0, 3).map(h2 => (
          <span key={h2} className="px-2.5 py-0.5 bg-stone-100 text-stone-600 text-xs font-medium rounded-full">{h2}</span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-stone-100">
        <div className="flex items-center gap-1 text-stone-500 text-xs">
          <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>{duration}</span>
        </div>
        <span className="flex items-center gap-1 text-sm font-bold text-green-700 group-hover:text-green-800 transition-colors font-['Urbanist',system-ui,-apple-system,sans-serif]">
          Explore <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </span>
      </div>
    </div>
  </Link>
);
