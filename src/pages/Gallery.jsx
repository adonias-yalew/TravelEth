import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Calendar,
  Compass,
  Search,
  Menu,
  X,
  ChevronDown,
  Star,
  ArrowRight,
  Coffee,
  Music,
  Mountain,
  Church,
  Clock,
  Users,
  Heart,
  Camera,
  Mail,
  Phone,
  Globe,
  Map,
  Sun,
  Wind,
  Award,
  TrendingUp,
  Grid3X3,
  Maximize2,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const fontHeading = "font-['Urbanist',system-ui,-apple-system,sans-serif]";

const CATEGORIES = ['All', 'Featured', 'Heritage', 'Nature', 'Culture', 'Adventure', 'Wildlife'];

const GALLERY_IMAGES = [
  {
    id: 1,
    src: '/lalibela.jpg',
    fullSrc: '/lalibela.jpg',
    title: 'Lalibela Rock Churches',
    location: 'Lalibela, Amhara Region',
    category: 'Heritage',
    description: 'The iconic rock-hewn churches of Lalibela, carved from solid volcanic rock in the 12th century. A UNESCO World Heritage site and one of Ethiopia\'s most sacred places.',
    photographer: 'Marcus Chen',
    views: '12.4K',
    likes: 856,
    featured: true,
    span: 'col-span-2 row-span-2',
  },
  {
    id: 2,
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg/1280px-Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg',
    fullSrc: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg',
    title: 'Simien Mountains Vista',
    location: 'Simien Mountains National Park',
    category: 'Nature',
    description: 'Dramatic escarpments and rugged peaks of the Simien Mountains, home to endemic gelada baboons and Ethiopian wolves.',
    photographer: 'Sarah Mitchell',
    views: '9.8K',
    likes: 642,
    featured: true,
    span: 'col-span-1 row-span-1',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=800&q=80',
    fullSrc: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=1600&q=90',
    title: 'Danakil Depression Colors',
    location: 'Afar Region',
    category: 'Adventure',
    description: 'Otherworldly sulfur springs and salt formations in one of the hottest places on Earth. A landscape that feels like another planet.',
    photographer: 'Elena Rodriguez',
    views: '7.2K',
    likes: 423,
    featured: false,
    span: 'col-span-1 row-span-1',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80',
    fullSrc: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1600&q=90',
    title: 'Lake Tana Monasteries',
    location: 'Bahir Dar',
    category: 'Heritage',
    description: 'Ancient island monasteries on Lake Tana, source of the Blue Nile, containing precious religious artifacts and manuscripts.',
    photographer: 'David Kim',
    views: '6.5K',
    likes: 389,
    featured: false,
    span: 'col-span-1 row-span-1',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    fullSrc: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1600&q=90',
    title: 'Axum Obelisks',
    location: 'Axum, Tigray Region',
    category: 'Heritage',
    description: 'Mysterious towering obelisks of the ancient Kingdom of Axum, marking the site of one of Africa\'s greatest civilizations.',
    photographer: 'James Wilson',
    views: '8.1K',
    likes: 512,
    featured: true,
    span: 'col-span-1 row-span-1',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80',
    fullSrc: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1600&q=90',
    title: 'Mursi Tribe Traditions',
    location: 'Omo Valley',
    category: 'Culture',
    description: 'A Mursi woman with traditional lip plate, representing one of Ethiopia\'s fascinating indigenous cultures.',
    photographer: 'Maria Santos',
    views: '15.3K',
    likes: 1.2,
    featured: true,
    span: 'col-span-1 row-span-2',
  },
  {
    id: 7,
    src: '/bunacermony.jpg',
    fullSrc: '/bunacermony.jpg',
    title: 'Ethiopian Coffee Ceremony',
    location: 'Kaffa Region',
    category: 'Culture',
    description: 'The traditional Ethiopian coffee ceremony, where beans are roasted, ground, and brewed in a ritual of hospitality.',
    photographer: 'Abebe Kebede',
    views: '5.7K',
    likes: 298,
    featured: false,
    span: 'col-span-1 row-span-1',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
    fullSrc: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=1600&q=90',
    title: 'Ethiopian Wolf',
    location: 'Bale Mountains',
    category: 'Wildlife',
    description: 'The rare Ethiopian wolf, the world\'s rarest canid, hunting rodents on the Sanetti Plateau.',
    photographer: 'Tom Anderson',
    views: '11.2K',
    likes: 934,
    featured: true,
    span: 'col-span-2 row-span-1',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    fullSrc: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=90',
    title: 'Gondar Castles',
    location: 'Gondar',
    category: 'Heritage',
    description: 'The medieval castles of Fasil Ghebbi, known as the \'Camelot of Africa\', showcasing unique Ethiopian architecture.',
    photographer: 'Lisa Park',
    views: '7.9K',
    likes: 445,
    featured: false,
    span: 'col-span-1 row-span-1',
  },
  {
    id: 10,
    src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80',
    fullSrc: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600&q=90',
    title: 'Blue Nile Falls',
    location: 'Tis Issat, Amhara',
    category: 'Nature',
    description: 'The magnificent Blue Nile Falls, locally known as \'Tis Issat\' (Smoke of Fire), a spectacular natural wonder.',
    photographer: 'Michael Brown',
    views: '9.3K',
    likes: 567,
    featured: false,
    span: 'col-span-1 row-span-1',
  },
  {
    id: 11,
    src: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=800&q=80',
    fullSrc: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=1600&q=90',
    title: 'Gelada Baboons',
    location: 'Simien Mountains',
    category: 'Wildlife',
    description: 'A troop of gelada baboons, the \'bleeding-heart monkeys\', grazing on the highland cliffs at sunrise.',
    photographer: 'Emma Davis',
    views: '6.8K',
    likes: 412,
    featured: false,
    span: 'col-span-1 row-span-1',
  },
  {
    id: 12,
    src: 'https://images.unsplash.com/photo-1518173946687-a4c036bc3c95?w=800&q=80',
    fullSrc: 'https://images.unsplash.com/photo-1518173946687-a4c036bc3c95?w=1600&q=90',
    title: 'Hamer Tribe Ceremony',
    location: 'Turmi, Omo Valley',
    category: 'Culture',
    description: 'The vibrant bull-jumping ceremony of the Hamer tribe, a rite of passage for young men.',
    photographer: 'Chris Johnson',
    views: '8.7K',
    likes: 678,
    featured: false,
    span: 'col-span-1 row-span-1',
  },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [favorites, setFavorites] = useState(new Set());

  const filteredImages = activeCategory === 'All' 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === activeCategory || (activeCategory === 'Featured' && img.featured));

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  const currentImage = filteredImages[currentIndex];

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar forceScrolled />

      {/* ── Hero ── */}
      <section className="relative pt-0 min-h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/lalibela.jpg"
            alt="Ethiopia Gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
        </div>

        <div className="relative z-10 w-full px-4 md:px-8 lg:px-16 pb-12 pt-32">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-5 border border-white/20">
            <Camera className="w-4 h-4 text-yellow-400" strokeWidth={1.5} />
            <span className={`text-white/90 text-sm font-semibold ${fontHeading}`}>Visual Journey</span>
          </div>
          <h1 className={`text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 leading-tight tracking-tight max-w-3xl ${fontHeading}`}>
            Ethiopia Through<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-300">
              The Lens
            </span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl font-light">
            Explore stunning photography from across Ethiopia — from ancient churches to dramatic landscapes, vibrant cultures to rare wildlife.
          </p>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-white py-10 border-b border-stone-100">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '120+', label: 'Curated Photos', sub: 'Professional collection' },
              { value: '12', label: 'Regions', sub: 'Complete coverage' },
              { value: '45K+', label: 'Total Views', sub: 'Community engagement' },
              { value: '4K', label: 'Resolution', sub: 'High quality images' },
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

      {/* ── Category Filters ── */}
      <section className="bg-white border-b border-stone-200 sticky top-[60px] z-40">
        <div className="w-full px-4 md:px-8 lg:px-16 py-4">
          <div className="flex flex-wrap gap-2 items-center justify-center">
            {CATEGORIES.map(cat => (
              <Button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                variant={activeCategory === cat ? 'default' : 'outline'}
                size="sm"
                className={`px-4 py-2 rounded-full text-sm font-semibold ${fontHeading}`}>
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery Grid ── */}
      <section className="py-12 px-4 md:px-8 lg:px-16">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-stone-500 text-sm">
            <span className={`font-bold text-stone-800 ${fontHeading}`}>{filteredImages.length}</span> photo{filteredImages.length !== 1 ? 's' : ''}
          </p>
          <div className="flex items-center gap-2 text-stone-400 text-sm">
            <Grid3X3 className="w-4 h-4" />
            <span>Masonry Grid</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {filteredImages.map((image, index) => (
            <div 
              key={image.id}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${image.span || 'col-span-1 row-span-1'}`}
              onClick={() => openLightbox(index)}
            >
              <img 
                src={image.src} 
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
              
              {/* Hover overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4">
                <p className={`text-white font-bold text-sm mb-1 ${fontHeading}`}>{image.title}</p>
                <div className="flex items-center gap-1 text-white/70 text-xs">
                  <MapPin className="w-3 h-3" />
                  <span>{image.location}</span>
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center gap-1 text-white/60 text-xs">
                    <Heart className="w-3 h-3" />
                    <span>{image.likes}</span>
                  </div>
                  <button className="ml-auto w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors">
                    <Maximize2 className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              {/* Category badge */}
              <div className="absolute top-3 left-3">
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold bg-black/40 text-white backdrop-blur-sm ${fontHeading}`}>
                  {image.category}
                </span>
              </div>

              {/* Featured badge */}
              {image.featured && (
                <div className="absolute top-3 right-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold bg-yellow-400 text-green-900 ${fontHeading}`}>
                    ★ Featured
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── Photographer CTA ── */}
      <section className="py-20 px-4 md:px-8 lg:px-16 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="flex h-1 w-24 rounded-full overflow-hidden">
              <div className="flex-1 bg-green-500" />
              <div className="flex-1 bg-yellow-400" />
              <div className="flex-1 bg-red-500" />
            </div>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-5 tracking-tight ${fontHeading}`}>
            Share Your Ethiopia Photos
          </h2>
          <p className="text-white/65 font-light leading-relaxed mb-8 max-w-2xl mx-auto">
            Are you a photographer who has captured Ethiopia's beauty? We would love to feature your work in our gallery. Join our community of visual storytellers.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:gallery@travel-eth.com"
              className={`px-8 py-3.5 rounded-full bg-green-600 text-white font-bold text-sm hover:bg-green-500 transition-colors inline-flex items-center gap-2 ${fontHeading}`}>
              <Camera className="w-4 h-4" />
              Submit Your Photos
            </a>
            <Link to="/tours"
              className={`px-8 py-3.5 rounded-full bg-white/10 text-white font-bold text-sm hover:bg-white/20 transition-colors inline-flex items-center gap-2 border border-white/20 ${fontHeading}`}>
              <MapPin className="w-4 h-4" />
              Plan Your Trip
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      {/* ── Lightbox ── */}
      {lightboxOpen && currentImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Navigation arrows */}
          <button 
            onClick={(e) => { e.stopPropagation(); goToPrev(); }}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Image container */}
          <div 
            className="max-w-6xl max-h-[85vh] w-full mx-8 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={currentImage.fullSrc} 
              alt={currentImage.title}
              className="max-h-[70vh] w-auto object-contain rounded-lg"
            />
            
            {/* Image info */}
            <div className="mt-6 text-center max-w-2xl">
              <h3 className={`text-2xl font-bold text-white mb-2 ${fontHeading}`}>{currentImage.title}</h3>
              <div className="flex items-center justify-center gap-4 text-white/60 text-sm mb-3">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{currentImage.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Camera className="w-4 h-4" />
                  <span>by {currentImage.photographer}</span>
                </div>
              </div>
              <p className="text-white/50 text-sm leading-relaxed mb-4">
                {currentImage.description}
              </p>
              
              {/* Action buttons */}
              <div className="flex items-center justify-center gap-3">
                <button 
                  onClick={() => toggleFavorite(currentImage.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                    favorites.has(currentImage.id) 
                      ? 'bg-red-500 text-white' 
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${favorites.has(currentImage.id) ? 'fill-current' : ''}`} />
                  {favorites.has(currentImage.id) ? 'Liked' : 'Like'}
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-colors">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-colors">
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </div>
            </div>

            {/* Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 text-sm">
              {currentIndex + 1} / {filteredImages.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
