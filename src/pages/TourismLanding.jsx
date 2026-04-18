import { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Calendar,
  Compass,
  Search,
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
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Tailwind font class replacement for CSS variable
const fontHeading = "font-['Urbanist',system-ui,-apple-system,sans-serif]";

const TourismLanding = () => {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing to Ethiopian travel updates!");
    setEmail("");
  };

  return (
    <>
      {" "}
      {/* Tourism Landing Page */}
      {/* ── Navigation ── */}
      <Navbar />
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster="https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg/1280px-Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg"
          >
            <source src="/videoplayback.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/65" />
        </div>

        {/* Subtle pattern overlay */}
        <div
          className="absolute inset-0 z-0 opacity-[0.06]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.8'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative z-10 w-full px-4 md:px-8 lg:px-16 pt-20 pb-8">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/25">
              <MapPin className="w-4 h-4 text-yellow-400" strokeWidth={1.5} />
              <span
                className={`text-white/90 text-sm font-semibold ${fontHeading}`}
              >
                Land of Origins · Africa
              </span>
            </div>

            {/* Headline */}
            <h1
              className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-5 leading-tight tracking-tight ${fontHeading}`}
            >
              Discover the
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-amber-400">
                Beauty of Ethiopia
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-white/75 max-w-xl mx-auto mb-8 font-light">
              Land of Origins, Culture, and Timeless Adventure
            </p>

            {/* CTA row  */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <Link
                to="/destinations"
                className={`inline-flex items-center space-x-2 px-8 py-4 rounded-full font-bold text-base text-green-800 bg-yellow-400 hover:bg-yellow-300 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 no-underline ${fontHeading}`}
              >
                <span>Explore Destinations</span>
                <ArrowRight className="w-5 h-5" strokeWidth={2} />
              </Link>
              <a
                href="https://youtu.be/KR2mSICf2wA?si=n1D7gIo_DLKMac0k"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-block px-8 py-4 rounded-full font-semibold text-base text-white bg-white/15 backdrop-blur-sm hover:bg-white/25 transition-all duration-300 border border-white/30 text-center ${fontHeading}`}
              >
                Watch Video
              </a>
            </div>

            {/* Ethiopian flag strip */}
            <div className="flex justify-center mb-10">
              <div className="flex rounded-full overflow-hidden h-1 w-28">
                <div className="flex-1 bg-green-600" />
                <div className="flex-1 bg-yellow-400" />
                <div className="flex-1 bg-red-600" />
              </div>
            </div>

            {/* Floating stat chips */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
              {[
                {
                  icon: (
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ),
                  label: "4.9 Average Rating",
                },
                {
                  icon: (
                    <Users
                      className="w-4 h-4 text-emerald-400"
                      strokeWidth={1.5}
                    />
                  ),
                  label: "10k+ Happy Travelers",
                },
                {
                  icon: (
                    <Award
                      className="w-4 h-4 text-amber-400"
                      strokeWidth={1.5}
                    />
                  ),
                  label: "9 UNESCO World Sites",
                },
              ].map(({ icon, label }) => (
                <div
                  key={label}
                  className={`flex items-center space-x-2 bg-white/12 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 ${fontHeading} text-[0.8125rem] font-semibold text-white`}
                >
                  {icon}
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Search widget */}
          <div className="max-w-3xl mx-auto bg-white/96 backdrop-blur-md rounded-2xl shadow-2xl p-4 sm:p-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label
                  className={`block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 ${fontHeading}`}
                >
                  Destination
                </label>
                <div className="flex items-center space-x-3 bg-stone-100 rounded-xl px-4 py-3">
                  <MapPin
                    className="w-4 h-4 text-green-700 flex-shrink-0"
                    strokeWidth={1.5}
                  />
                  <input
                    type="text"
                    placeholder="Lalibela, Simien…"
                    className="bg-transparent w-full outline-none text-stone-800 placeholder-stone-400 text-sm"
                  />
                </div>
              </div>
              <div>
                <label
                  className={`block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 ${fontHeading}`}
                >
                  When
                </label>
                <div className="flex items-center space-x-3 bg-stone-100 rounded-xl px-4 py-3">
                  <Calendar
                    className="w-4 h-4 text-green-700 flex-shrink-0"
                    strokeWidth={1.5}
                  />
                  <input
                    type="text"
                    placeholder="Add dates"
                    className="bg-transparent w-full outline-none text-stone-800 placeholder-stone-400 text-sm"
                  />
                </div>
              </div>
              <div className="flex items-end">
                <button
                  className={`w-full py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-900 transition-all duration-300 shadow-md flex items-center justify-center space-x-2 ${fontHeading}`}
                >
                  <Search className="w-4 h-4" strokeWidth={2} />
                  <span>Search Tours</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white rounded-full" />
          </div>
        </div>
      </section>
      {/* ── Top Destinations ── */}
      <section className="py-24 bg-stone-50">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <SectionHeader
            badge={
              <>
                <MapPin className="w-4 h-4 text-green-700" strokeWidth={1.5} />
                <span
                  className={`text-green-800 text-sm font-bold ${fontHeading}`}
                >
                  Top Destinations
                </span>
              </>
            }
            badgeBg="bg-green-100"
            title={
              <>
                Explore Ethiopia's{" "}
                <span className="text-green-700">Hidden Gems</span>
              </>
            }
            subtitle="From ancient rock-hewn churches to dramatic mountain landscapes"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {[
              {
                image: "/lalibela.jpg",
                name: "Lalibela",
                location: "Rock-Hewn Churches",
                description:
                  "Ancient monolithic churches carved from rock in the 12th century",
                rating: 4.9,
              },
              {
                image:
                  "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg/1280px-Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg",
                name: "Simien Mountains",
                location: "National Park",
                description:
                  "UNESCO World Heritage site with dramatic cliffs and rare wildlife",
                rating: 4.8,
              },
              {
                image:
                  "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=600&q=80",
                name: "Danakil Depression",
                location: "Afar Region",
                description:
                  "One of the hottest places on Earth with otherworldly landscapes",
                rating: 4.7,
              },
              {
                image:
                  "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80",
                name: "Lake Tana",
                location: "Bahir Dar",
                description:
                  "Source of the Blue Nile with ancient island monasteries",
                rating: 4.8,
              },
              {
                image:
                  "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80",
                name: "Aksum",
                location: "Ancient City",
                description:
                  "Home to mysterious obelisks and the Ark of the Covenant legend",
                rating: 4.9,
              },
            ].map((d) => (
              <DestinationCard key={d.name} {...d} />
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              className={`inline-flex items-center space-x-2 px-8 py-3 rounded-full font-bold text-sm text-green-700 border-2 border-green-600 hover:bg-green-600 hover:text-white transition-all duration-300 ${fontHeading}`}
            >
              <span>View All Destinations</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </section>
      {/* ── Ethiopian Experiences ── */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <SectionHeader
            badge={
              <>
                <Heart className="w-4 h-4 text-amber-600" strokeWidth={1.5} />
                <span
                  className={`text-amber-700 text-sm font-bold ${fontHeading}`}
                >
                  Ethiopian Experiences
                </span>
              </>
            }
            badgeBg="bg-amber-100"
            title={
              <>
                Immerse in <span className="text-amber-600">Rich Culture</span>
              </>
            }
            subtitle="Authentic experiences that connect you with Ethiopia's timeless heritage"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ExperienceCard
              icon={<Coffee className="w-8 h-8" strokeWidth={1.5} />}
              title="Coffee Ceremony"
              description="Participate in the traditional Ethiopian coffee ceremony, a symbol of hospitality"
              color="bg-amber-50 text-amber-600"
            />
            <ExperienceCard
              icon={<Music className="w-8 h-8" strokeWidth={1.5} />}
              title="Cultural Festivals"
              description="Experience Timkat, Meskel, and other vibrant religious celebrations"
              color="bg-red-50 text-red-600"
            />
            <ExperienceCard
              icon={<Mountain className="w-8 h-8" strokeWidth={1.5} />}
              title="Hiking & Nature"
              description="Trek through dramatic landscapes and spot endemic wildlife"
              color="bg-green-50 text-green-700"
            />
            <ExperienceCard
              icon={<Church className="w-8 h-8" strokeWidth={1.5} />}
              title="Historic Churches"
              description="Visit ancient churches and monasteries dating back centuries"
              color="bg-blue-50 text-blue-600"
            />
          </div>
        </div>
      </section>
      {/* ── Tour Packages ── */}
      <section className="py-24 bg-stone-50">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <SectionHeader
            badge={
              <>
                <Clock className="w-4 h-4 text-green-700" strokeWidth={1.5} />
                <span
                  className={`text-green-800 text-sm font-bold ${fontHeading}`}
                >
                  Tour Packages
                </span>
              </>
            }
            badgeBg="bg-green-100"
            title={
              <>
                Curated <span className="text-green-700">Tour Packages</span>
              </>
            }
            subtitle="Hand-crafted itineraries for unforgettable Ethiopian adventures"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TourPackageCard
              name="Historic North"
              duration="7 Days"
              price="$1,299"
              image="/lalibela.jpg"
              highlights={[
                "Lalibela Churches",
                "Axum Obelisks",
                "Gondar Castles",
              ]}
            />
            <TourPackageCard
              name="Simien Trek"
              duration="5 Days"
              price="$899"
              image="https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg/1280px-Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg"
              highlights={["Ras Dashen Peak", "Gelada Baboons", "Scenic Camps"]}
              featured
            />
            <TourPackageCard
              name="Cultural South"
              duration="10 Days"
              price="$1,599"
              image="https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=600&q=80"
              highlights={["Omo Valley Tribes", "Coffee Region", "Wildlife"]}
            />
          </div>
        </div>
      </section>
      {/* ── Testimonials ── */}
      <section className="py-24 bg-gradient-to-br from-green-800 to-green-950 text-white">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <SectionHeader
            badge={
              <>
                <Users className="w-4 h-4 text-yellow-400" strokeWidth={1.5} />
                <span className={`text-white text-sm font-bold ${fontHeading}`}>
                  Traveler Stories
                </span>
              </>
            }
            badgeBg="bg-white/20"
            title="What Travelers Say"
            subtitle="Real experiences from explorers around the world"
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <TestimonialCard
              quote="The Lalibela churches left me speechless. Ethiopia's history and spirituality are truly unique."
              author="Sarah Mitchell"
              role="Travel Blogger"
              image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
              country="USA"
            />
            <TestimonialCard
              quote="Trekking the Simien Mountains was life-changing. The views, the wildlife, the people — unforgettable!"
              author="Marcus Chen"
              role="Photographer"
              image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
              country="Canada"
            />
            <TestimonialCard
              quote="The coffee ceremony experience was so warm and welcoming. Ethiopian hospitality is unmatched."
              author="Elena Rodriguez"
              role="Adventure Traveler"
              image="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80"
              country="Spain"
            />
          </div>
        </div>
      </section>
      {/* ── Gallery ── */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <SectionHeader
            badge={
              <>
                <Camera className="w-4 h-4 text-purple-600" strokeWidth={1.5} />
                <span
                  className={`text-purple-700 text-sm font-bold ${fontHeading}`}
                >
                  Gallery
                </span>
              </>
            }
            badgeBg="bg-purple-100"
            title={
              <>
                Visual <span className="text-purple-600">Journey</span>
              </>
            }
            subtitle="A glimpse of Ethiopia's breathtaking beauty"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <GalleryImage
              src="/lalibela.jpg"
              alt="Lalibela Churches"
              className="col-span-2 row-span-2"
              tall
            />
            <GalleryImage
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg/1280px-Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg"
              alt="Simien Mountains"
            />
            <GalleryImage
              src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&q=80"
              alt="Lake Tana"
            />
            <GalleryImage
              src="https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=400&q=80"
              alt="Danakil Depression"
            />
            <GalleryImage
              src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80"
              alt="Aksum"
            />
          </div>
        </div>
      </section>
      {/* ── Newsletter ── */}
      <section className="py-24 bg-stone-100">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-green-700 to-green-900 rounded-3xl p-8 md:p-14 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/8 rounded-full -translate-y-1/3 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/8 rounded-full translate-y-1/3 -translate-x-1/3" />
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-yellow-400/20 border border-yellow-400/30 mb-6">
                <Mail className="w-7 h-7 text-yellow-400" strokeWidth={1.5} />
              </div>
              <h2
                className={`text-3xl sm:text-4xl font-bold mb-3 ${fontHeading}`}
              >
                Get Travel Updates
              </h2>
              <p className="text-white/70 mb-8 max-w-lg mx-auto text-lg font-light">
                Subscribe for exclusive deals, travel tips, and Ethiopian
                cultural insights
              </p>
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-6 py-4 rounded-full text-stone-800 placeholder-stone-400 outline-none focus:ring-4 focus:ring-yellow-400/25 bg-white border-0 h-auto"
                />
                <Button
                  type="submit"
                  variant="gold"
                  className={`px-7 py-4 rounded-full font-bold ${fontHeading}`}
                >
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/* ── Footer ── */}
      <footer className="bg-stone-950 text-white">
        <div className="w-full px-4 md:px-8 lg:px-16 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-700 via-yellow-500 to-red-600 flex items-center justify-center">
                  <Globe className="w-4 h-4 text-white" strokeWidth={1.5} />
                </div>
                <span className={`text-xl font-bold ${fontHeading}`}>
                  Visit
                  <span className="text-[#0ab045]">Ethiopia</span>
                </span>
              </div>
              <p className="text-stone-400 leading-relaxed mb-6 text-sm">
                Your gateway to authentic Ethiopian experiences. Discover
                ancient history, breathtaking landscapes, and warm hospitality.
              </p>
              <div className="flex space-x-3">
                <SocialIcon
                  icon={<Globe className="w-4 h-4" strokeWidth={1.5} />}
                />
                <SocialIcon
                  icon={<Mail className="w-4 h-4" strokeWidth={1.5} />}
                />
                <SocialIcon
                  icon={<Camera className="w-4 h-4" strokeWidth={1.5} />}
                />
                <SocialIcon
                  icon={<Heart className="w-4 h-4" strokeWidth={1.5} />}
                />
              </div>
            </div>

            {/* About Ethiopia */}
            <div>
              <h3 className={`font-bold text-base mb-5 ${fontHeading}`}>
                About Ethiopia
              </h3>
              <ul className="space-y-3 text-stone-400 text-sm">
                {[
                  "History & Heritage",
                  "Culture & Traditions",
                  "Food & Cuisine",
                  "Coffee Origin",
                ].map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="hover:text-green-500 transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className={`font-bold text-base mb-5 ${fontHeading}`}>
                Quick Links
              </h3>
              <ul className="space-y-3 text-stone-400 text-sm">
                {["Destinations", "Tour Packages", "Travel Guide", "Blog"].map(
                  (l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="hover:text-green-500 transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className={`font-bold text-base mb-5 ${fontHeading}`}>
                Contact Us
              </h3>
              <ul className="space-y-4 text-stone-400 text-sm">
                <li className="flex items-start space-x-3">
                  <MapPin
                    className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <span>
                    Addis Ababa, Ethiopia
                    <br />
                    Bole District, Africa Avenue
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail
                    className="w-4 h-4 text-green-500 flex-shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>info@travel-eth.com</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone
                    className="w-4 h-4 text-green-500 flex-shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>+251 911 234 567</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Ethiopian Flag Strip */}
        <div className="flex h-1">
          <div className="flex-1 bg-green-600" />
          <div className="flex-1 bg-yellow-500" />
          <div className="flex-1 bg-red-600" />
        </div>

        {/* Bottom bar */}
        <div className="bg-black/40 py-5">
          <div className="w-full px-4 md:px-8 lg:px-16 flex flex-col md:flex-row justify-between items-center text-stone-500 text-xs gap-3">
            <p>© 2026 Visit Ethiopia. All rights reserved.</p>
            <div className="flex space-x-5">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                (l) => (
                  <a
                    key={l}
                    href="#"
                    className="hover:text-white transition-colors"
                  >
                    {l}
                  </a>
                ),
              )}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

/* ── Sub-components ─────────────────────────────────────────────── */

const SectionHeader = ({ badge, badgeBg, title, subtitle, light = false }) => (
  <div className="text-center mb-14">
    <div
      className={`inline-flex items-center space-x-2 ${badgeBg} rounded-full px-4 py-1.5 mb-4`}
    >
      {badge}
    </div>
    <h2
      className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-3 tracking-tight ${light ? "text-white" : "text-stone-900"}`}
    >
      {title}
    </h2>
    <p
      className={`text-base ${light ? "text-white/65" : "text-stone-500"} max-w-xl mx-auto font-light`}
    >
      {subtitle}
    </p>
  </div>
);

const DestinationCard = ({ image, name, location, description, rating }) => (
  <div className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100">
    <div className="relative overflow-hidden">
      <img
        src={image}
        alt={name}
        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          className={`w-full py-2 rounded-lg font-bold text-xs bg-white text-green-700 hover:bg-green-50 transition-colors ${fontHeading}`}
        >
          View Details
        </button>
      </div>
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center space-x-1">
        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
        <span
          className={`font-bold text-stone-800 text-xs ${fontHeading}`}
        >
          {rating}
        </span>
      </div>
    </div>
    <div className="p-4">
      <p
        className={`text-xs font-bold text-green-700 uppercase tracking-wider mb-1 ${fontHeading}`}
      >
        {location}
      </p>
      <h3
        className={`text-lg font-bold text-stone-900 mb-1.5 ${fontHeading}`}
      >
        {name}
      </h3>
      <p className="text-stone-500 text-xs leading-relaxed">{description}</p>
    </div>
  </div>
);

const ExperienceCard = ({ icon, title, description, color }) => (
  <div className="group text-center p-7 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-stone-100">
    <div
      className={`inline-flex items-center justify-center w-18 h-18 rounded-2xl mb-5 w-16 h-16 transition-transform duration-300 group-hover:scale-110 ${color}`}
    >
      {icon}
    </div>
    <h3
      className="text-lg font-bold text-stone-900 mb-2"
    >
      {title}
    </h3>
    <p className="text-stone-500 leading-relaxed text-sm">{description}</p>
  </div>
);

const TourPackageCard = ({
  name,
  duration,
  price,
  image,
  highlights,
  featured,
}) => (
  <div
    className={`group bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl ${
      featured
        ? "ring-2 ring-yellow-400 shadow-xl scale-[1.03]"
        : "shadow-sm border border-stone-100"
    }`}
  >
    {featured && (
      <div
        className={`bg-gradient-to-r from-yellow-400 to-amber-400 text-green-900 text-center py-2 font-bold text-xs tracking-wide ${fontHeading}`}
      >
        ★ Most Popular
      </div>
    )}
    <div className="relative overflow-hidden">
      <img
        src={image}
        alt={name}
        className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3.5 py-1.5">
        <span
          className={`text-xs font-bold text-stone-800 ${fontHeading}`}
        >
          {duration}
        </span>
      </div>
    </div>
    <div className="p-6">
      <h3
        className={`text-xl font-bold text-stone-900 mb-2 ${fontHeading}`}
      >
        {name}
      </h3>
      <div className="flex items-baseline space-x-1 mb-4">
        <span
          className={`text-3xl font-bold text-green-700 ${fontHeading}`}
        >
          {price}
        </span>
        <span className="text-stone-400 text-sm">/person</span>
      </div>
      <ul className="space-y-2 mb-6">
        {highlights.map((h) => (
          <li
            key={h}
            className="flex items-center space-x-2 text-stone-600 text-sm"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
            <span>{h}</span>
          </li>
        ))}
      </ul>
      <Button
        className={`w-full rounded-xl font-bold text-sm ${
          featured
            ? "bg-gradient-to-r from-yellow-400 to-amber-400 text-green-900 hover:shadow-lg"
            : "bg-green-700 text-white hover:bg-green-800"
        } ${fontHeading}`}
      >
        Book Now
      </Button>
    </div>
  </div>
);

const TestimonialCard = ({ quote, author, role, image, country }) => (
  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-7 border border-white/15">
    <div className="flex space-x-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
    <p className="text-white/85 text-base leading-relaxed mb-6 font-light">
      "{quote}"
    </p>
    <div className="flex items-center space-x-3">
      <img
        src={image}
        alt={author}
        className="w-11 h-11 rounded-full object-cover border-2 border-white/20"
      />
      <div>
        <h4
          className={`font-bold text-white text-sm ${fontHeading}`}
        >
          {author}
        </h4>
        <p className="text-white/55 text-xs">
          {role} · {country}
        </p>
      </div>
    </div>
  </div>
);

const GalleryImage = ({ src, alt, className = "", tall = false }) => (
  <div
    className={`group relative overflow-hidden rounded-2xl cursor-pointer ${className} ${tall ? "min-h-64" : "h-40 md:h-48"}`}
  >
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <p
        className={`text-white font-bold text-sm ${fontHeading}`}
      >
        {alt}
      </p>
    </div>
  </div>
);

const SocialIcon = ({ icon }) => (
  <a
    href="#"
    className="w-9 h-9 rounded-full bg-stone-800 flex items-center justify-center text-stone-400 hover:bg-green-700 hover:text-white transition-all duration-300"
  >
    {icon}
  </a>
);

export default TourismLanding;
