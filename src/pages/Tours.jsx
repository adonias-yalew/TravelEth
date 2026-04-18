import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, MapPin, Star, ArrowRight, Check, ChevronDown, Mountain, Coffee, Church, Camera } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { fontHeading } from '../styles/theme.js';
import { Button } from '@/components/ui/button';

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
    featured: false,
    rating: 4.9, reviews: 341,
    image: '/lalibela.jpg',
    description: 'The classic Ethiopian journey tracing the ancient kingdoms of the north — rock churches, obelisks, castle cities, and island monasteries.',
    highlights: ['Lalibela Rock Churches', 'Axum Obelisks', 'Gondar Castles', 'Lake Tana Monasteries', 'Blue Nile Falls'],
    includes: ['Flights (domestic)', 'All accommodations', 'Expert guide', 'All meals', 'Park fees'],
    tag: 'Best Seller',
    tagColor: 'bg-green-600',
    icon: <Church className="w-5 h-5" strokeWidth={1.5} />,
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
    featured: true,
    rating: 4.9, reviews: 218,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg/1280px-Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg',
    description: 'Trek across the dramatic rooftop of Africa, camping among gelada baboons, rare Ethiopian wolves, and breathtaking escarpment views.',
    highlights: ['Ras Dashen Summit (4,550m)', 'Gelada Baboon Herds', 'Ethiopian Wolf Sightings', 'Scenic Campfire Nights', 'Chenek Viewpoint'],
    includes: ['Camping gear', 'Park entry', 'Licensed scout', 'All meals', 'Porter service'],
    tag: 'Most Popular',
    tagColor: 'bg-yellow-500',
    icon: <Mountain className="w-5 h-5" strokeWidth={1.5} />,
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
    featured: false,
    rating: 4.8, reviews: 156,
    image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=700&q=80',
    description: "Descend into the hottest place on Earth — lava lakes, neon sulfur springs, and crystalline salt flats in one of the planet's most alien landscapes.",
    highlights: ['Erta Ale Active Lava Lake', 'Dallol Sulfur Springs', 'Salt Flats of Karum', 'Afar Village Visit', 'Sunrise at the Crater'],
    includes: ['Armed escort', 'Camping gear', 'All transport', 'All meals', 'Expert guide'],
    tag: 'Extreme',
    tagColor: 'bg-red-600',
    icon: <Mountain className="w-5 h-5" strokeWidth={1.5} />,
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
    featured: false,
    rating: 4.9, reviews: 198,
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=700&q=80',
    description: "Immerse in the living cultures of the Mursi, Hamar, Dassanach, and Karo peoples — one of the world's last bastions of untouched tribal tradition.",
    highlights: ['Mursi Tribe Visit', 'Hamar Bull Jump Ceremony', 'Karo Body Paint Art', 'Omo River Cruise', 'Local Village Stays'],
    includes: ['Cultural guides', 'Village permits', 'All accommodation', 'All meals', 'Photography support'],
    tag: 'Unique',
    tagColor: 'bg-rose-600',
    icon: <Camera className="w-5 h-5" strokeWidth={1.5} />,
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
    featured: false,
    rating: 4.7, reviews: 134,
    image: '/bunacermony.jpg',
    description: "Trace coffee from its birthplace in the Kaffa highlands — walk through wild forest coffee gardens, witness the ceremony, and taste from the source.",
    highlights: ['Kaffa Biosphere Reserve', 'Wild Coffee Forest Walk', 'Traditional Ceremony', 'Coffee Farm Stay', 'Yirgacheffe Tasting'],
    includes: ['Coffee farm tours', 'Tastings included', 'All accommodation', 'All meals', 'Cultural guide'],
    tag: 'Specialty',
    tagColor: 'bg-amber-600',
    icon: <Coffee className="w-5 h-5" strokeWidth={1.5} />,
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
    featured: false,
    rating: 4.8, reviews: 112,
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=700&q=80',
    description: "Africa's most important highland ecosystem — home to the Ethiopian wolf (the world's rarest canid), mountain nyala, and 300+ bird species.",
    highlights: ['Ethiopian Wolf Search', 'Mountain Nyala Trekking', 'Sanetti Plateau (4,380m)', 'Harenna Forest', 'Birding Trails'],
    includes: ['Park fees', 'Expert naturalist', 'All accommodation', 'All meals', 'Binoculars provided'],
    tag: 'Wildlife',
    tagColor: 'bg-emerald-600',
    icon: <Mountain className="w-5 h-5" strokeWidth={1.5} />,
  },
];

const CATEGORIES = ['All', 'Heritage', 'Adventure', 'Culture', 'Wildlife'];
const DURATIONS = ['All', '1–5 Days', '6–10 Days', '11+ Days'];
const DIFFICULTIES = ['All', 'Easy', 'Moderate', 'Challenging'];

export default function Tours() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeDuration, setActiveDuration] = useState('All');
  const [activeDifficulty, setActiveDifficulty] = useState('All');

  const filtered = ALL_TOURS.filter(t => {
    const catOk = activeCategory === 'All' || t.category === activeCategory;
    const durOk = activeDuration === 'All' ||
      (activeDuration === '1–5 Days' && t.days <= 5) ||
      (activeDuration === '6–10 Days' && t.days >= 6 && t.days <= 10) ||
      (activeDuration === '11+ Days' && t.days > 10);
    const difOk = activeDifficulty === 'All' || t.difficulty === activeDifficulty;
    return catOk && durOk && difOk;
  });

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar forceScrolled />

      {/* ── Hero ── */}
      <section className="relative pt-0 min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg/1280px-Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg"
            alt="Ethiopia tours"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
        </div>

        <div className="relative z-10 w-full px-4 md:px-8 lg:px-16 pb-16 pt-32">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-5 border border-white/20">
            <MapPin className="w-4 h-4 text-yellow-400" strokeWidth={1.5} />
            <span className={`text-white/90 text-sm font-semibold ${fontHeading}`}>Handcrafted Itineraries</span>
          </div>
          <h1 className={`text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 leading-tight tracking-tight max-w-3xl ${fontHeading}`}>
            Plan Your Ethiopian<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-300">
              Adventure
            </span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl font-light">
            Expertly guided tours for every traveler — from trekkers to culture seekers, wildlife lovers to history buffs.
          </p>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="bg-white py-12 border-b border-stone-100">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '6+', label: 'Curated Tours', sub: 'All regions covered' },
              { value: '4.9★', label: 'Avg. Rating', sub: 'From 1,159+ reviews' },
              { value: '100%', label: 'Local Guides', sub: 'Expert, licensed' },
              { value: 'Free', label: 'Cancellation', sub: 'Up to 7 days before' },
            ].map(({ value, label, sub }) => (
              <div key={label} className="text-center p-4">
                <div className={`text-2xl font-bold text-green-700 mb-1 ${fontHeading}`}>{value}</div>
                <div className={`text-sm font-bold text-stone-800 mb-0.5 ${fontHeading}`}>{label}</div>
                <div className="text-xs text-stone-400">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Filters ── */}
      <section className="bg-white border-b border-stone-200 sticky top-[60px] z-40 shadow-xs">
        <div className="w-full px-4 md:px-8 lg:px-16 py-4">
          <div className="flex flex-wrap gap-4 items-center">
            <FilterGroup label="Category" options={CATEGORIES} active={activeCategory} onChange={setActiveCategory} color="green" />
            <FilterGroup label="Duration" options={DURATIONS} active={activeDuration} onChange={setActiveDuration} color="blue" />
            <FilterGroup label="Difficulty" options={DIFFICULTIES} active={activeDifficulty} onChange={setActiveDifficulty} color="orange" />
          </div>
        </div>
      </section>

      {/* ── Tours Grid ── */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="mb-6">
          <p className="text-stone-500 text-sm">
            <span className={`font-bold text-stone-800 ${fontHeading}`}>{filtered.length}</span> tour{filtered.length !== 1 ? 's' : ''} available
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24 text-stone-400">
            <Mountain className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className={`text-lg font-medium ${fontHeading}`}>No tours match your filters</p>
            <Button onClick={() => { setActiveCategory('All'); setActiveDuration('All'); setActiveDifficulty('All'); }}
              size="sm"
              className={`mt-4 px-6 py-2 rounded-full text-sm font-bold ${fontHeading}`}>
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filtered.map(tour => <TourCard key={tour.id} {...tour} />)}
          </div>
        )}
      </section>

      {/* ── Custom Tour CTA ── */}
      <section className="py-20 px-4 md:px-8 lg:px-16 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex h-1 w-16 rounded-full overflow-hidden mb-6">
              <div className="flex-1 bg-green-500" />
              <div className="flex-1 bg-yellow-400" />
              <div className="flex-1 bg-red-500" />
            </div>
            <h2 className={`text-3xl sm:text-4xl font-bold mb-5 tracking-tight ${fontHeading}`}>
              Want a Custom Tour?
            </h2>
            <p className="text-white/65 font-light leading-relaxed mb-6">
              Our expert travel designers will craft a completely personalized Ethiopia itinerary — your dates, your pace, your interests. Private group tours available.
            </p>
            <ul className="space-y-3 mb-8">
              {['Private guide for your group', 'Flexible dates & duration', 'Any combination of destinations', 'Honeymoon & special occasion packages'].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm text-white/80">
                  <Check className="w-4 h-4 text-green-400 flex-shrink-0" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
            <a href="mailto:info@travel-eth.com"
              className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-green-600 text-white font-bold text-sm no-underline hover:bg-green-500 transition-colors ${fontHeading}`}>
              Plan My Custom Tour <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </a>
          </div>
          <div className="relative rounded-3xl overflow-hidden h-80">
            <img
              src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=700&q=80"
              alt="Custom tour Ethiopia"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-5 left-5 bg-white/95 rounded-xl p-4">
              <div className={`text-lg font-bold text-stone-900 ${fontHeading}`}>From $99/day</div>
              <div className="text-xs text-stone-500">All-inclusive custom packages</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const FilterGroup = ({ label, options, active, onChange, color }) => {
  const activeClass = color === 'green' ? 'bg-green-700 text-white' : color === 'blue' ? 'bg-blue-600 text-white' : 'bg-orange-500 text-white';
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className={`text-xs font-bold text-stone-400 uppercase tracking-wider ${fontHeading}`}>{label}:</span>
      {options.map(opt => (
        <button key={opt} onClick={() => onChange(opt)}
          className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
            active === opt ? activeClass : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
          } ${fontHeading}`}>
          {opt}
        </button>
      ))}
    </div>
  );
};

const difficultyColor = { Easy: 'text-green-700 bg-green-50', Moderate: 'text-blue-700 bg-blue-50', Challenging: 'text-red-700 bg-red-50' };

const TourCard = ({ id, name, duration, price, difficulty, groupSize, category, featured, rating, reviews, image, description, highlights, includes, tag, tagColor, icon }) => (
  <div className={`group bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl ${
    featured ? 'ring-2 ring-yellow-400 shadow-xl' : 'shadow-sm border border-stone-100'
  }`}>
    {featured && (
      <div className={`bg-gradient-to-r from-yellow-400 to-amber-400 text-green-900 text-center py-2 font-bold text-xs tracking-wide ${fontHeading}`}>
        ★ Most Popular Choice
      </div>
    )}
    <div className="relative overflow-hidden h-60">
      <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      <div className={`absolute top-4 left-4 ${tagColor} text-white text-xs font-bold px-3 py-1 rounded-full ${fontHeading}`}>{tag}</div>
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
        <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
          <span className={`font-bold text-stone-800 text-xs ${fontHeading}`}>{rating}</span>
          <span className="text-stone-400 text-xs">({reviews})</span>
        </div>
      </div>
    </div>

    <div className="p-6">
      <div className="flex items-start justify-between mb-3">
        <h3 className={`text-xl font-bold text-stone-900 leading-tight ${fontHeading}`}>{name}</h3>
        <div className="text-right flex-shrink-0 ml-3">
          <div className={`text-2xl font-bold text-green-700 ${fontHeading}`}>${price.toLocaleString()}</div>
          <div className="text-xs text-stone-400">per person</div>
        </div>
      </div>

      <p className="text-stone-500 text-sm leading-relaxed mb-4 line-clamp-2">{description}</p>

      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex items-center gap-1.5 text-stone-500 text-xs">
          <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>{duration}</span>
        </div>
        <div className="flex items-center gap-1.5 text-stone-500 text-xs">
          <Users className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>{groupSize} pax</span>
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${difficultyColor[difficulty]} ${fontHeading}`}>{difficulty}</span>
      </div>

      {/* Highlights */}
      <div className="mb-4">
        <p className={`text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 ${fontHeading}`}>Highlights</p>
        <div className="flex flex-wrap gap-1.5">
          {highlights.slice(0, 4).map(hl => (
            <span key={hl} className="px-2.5 py-0.5 bg-stone-100 text-stone-600 text-xs rounded-full">{hl}</span>
          ))}
        </div>
      </div>

      {/* Includes */}
      <div className="mb-5 grid grid-cols-2 gap-1">
        {includes.slice(0, 4).map(inc => (
          <div key={inc} className="flex items-center gap-1.5 text-xs text-stone-500">
            <Check className="w-3 h-3 text-green-500 flex-shrink-0" strokeWidth={2.5} />
            <span>{inc}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <Link
          to={`/book-tour?tour=${id}`}
          className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all duration-300 text-center no-underline ${
            featured
              ? 'bg-gradient-to-r from-yellow-400 to-amber-400 text-green-900 hover:shadow-md'
              : 'bg-green-700 text-white hover:bg-green-800'
          } ${fontHeading}`}>
          Book Now
        </Link>
        <button className={`px-4 py-3 rounded-xl font-bold text-sm border-2 border-stone-200 text-stone-600 hover:border-green-600 hover:text-green-700 transition-colors ${fontHeading}`}>
          Details
        </button>
      </div>
    </div>
  </div>
);
