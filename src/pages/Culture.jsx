import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, Music, Church, Utensils, BookOpen, Palette, Heart, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const fontHeading = "font-['Urbanist',system-ui,-apple-system,sans-serif]";

export default function Culture() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar forceScrolled />

      {/* ── Hero ── */}
      <section className="relative pt-0 min-h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1600&q=80"
            alt="Ethiopian culture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
        </div>

        {/* Decorative pattern */}
        <div className="absolute inset-0 z-0 opacity-[0.05]"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='52' height='26' viewBox='0 0 52 26' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M10 10c0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6h2c0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4v2c-3.314 0-6-2.686-6-6 0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6zm25.464-1.95l8.486 8.486-1.414 1.414-8.486-8.486 1.414-1.414z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}
        />

        <div className="relative z-10 w-full px-4 md:px-8 lg:px-16 pb-16 pt-32">
          <div className="inline-flex items-center space-x-2 bg-amber-500/20 backdrop-blur-sm rounded-full px-4 py-2 mb-5 border border-amber-400/30">
            <Heart className="w-4 h-4 text-amber-400" strokeWidth={1.5} />
            <span className="text-amber-300 text-sm font-semibold" >3,000+ Years of Heritage</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 leading-tight tracking-tight max-w-3xl" >
            Discover Ethiopian<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-300">
              Living Heritage
            </span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl font-light">
            One of humanity's oldest civilizations — rich in ceremony, music, faith, and flavor that has endured for millennia.
          </p>
        </div>
      </section>

      {/* ── Culture Pillars ── */}
      <section className="py-16 bg-white">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: <Coffee className="w-6 h-6" strokeWidth={1.5} />, label: 'Coffee', color: 'text-amber-600 bg-amber-50' },
              { icon: <Music className="w-6 h-6" strokeWidth={1.5} />, label: 'Festivals', color: 'text-red-600 bg-red-50' },
              { icon: <Church className="w-6 h-6" strokeWidth={1.5} />, label: 'Faith', color: 'text-blue-600 bg-blue-50' },
              { icon: <Utensils className="w-6 h-6" strokeWidth={1.5} />, label: 'Cuisine', color: 'text-green-600 bg-green-50' },
              { icon: <Palette className="w-6 h-6" strokeWidth={1.5} />, label: 'Art & Craft', color: 'text-purple-600 bg-purple-50' },
              { icon: <BookOpen className="w-6 h-6" strokeWidth={1.5} />, label: 'History', color: 'text-stone-600 bg-stone-100' },
            ].map(({ icon, label, color }) => (
              <div key={label} className="flex flex-col items-center gap-3 p-5 bg-white rounded-2xl border border-stone-100 hover:shadow-md transition-all duration-300 cursor-pointer group hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color} transition-transform duration-300 group-hover:scale-110`}>
                  {icon}
                </div>
                <span className="text-sm font-bold text-stone-700" >{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Coffee Ceremony ── */}
      <section className="py-24 bg-stone-50">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-amber-100 rounded-full px-4 py-1.5 mb-5">
                <Coffee className="w-4 h-4 text-amber-600" strokeWidth={1.5} />
                <span className="text-amber-700 text-sm font-bold" >Origin of Coffee</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-6 tracking-tight leading-tight" >
                The Ethiopian<br />
                <span className="text-amber-600">Coffee Ceremony</span>
              </h2>
              <p className="text-stone-500 leading-relaxed mb-5 font-light">
                Coffee was born in Ethiopia — in the highlands of Kaffa — and the Ethiopian coffee ceremony (Bunna) is far more than just brewing a drink. It is a social ritual lasting up to two hours, a sacred act of community, hospitality, and connection.
              </p>
              <p className="text-stone-500 leading-relaxed mb-8 font-light">
                Green beans are washed, roasted over charcoal, ground by hand with a <em>mukecha</em>, then brewed in a clay <em>jebena</em> pot. Three rounds — <em>Abol</em>, <em>Tona</em>, and <em>Baraka</em> — are served, each with its own meaning.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: '1st Cup', label: 'Abol — Full Strength', color: 'bg-amber-50 border-amber-200' },
                  { value: '2nd Cup', label: 'Tona — Milder Blend', color: 'bg-amber-50 border-amber-200' },
                  { value: '3rd Cup', label: 'Baraka — A Blessing', color: 'bg-amber-50 border-amber-200' },
                ].map(({ value, label, color }) => (
                  <div key={value} className={`p-4 rounded-xl border ${color} text-center`}>
                    <div className="text-sm font-bold text-amber-700 mb-1" >{value}</div>
                    <div className="text-xs text-stone-500">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="/bunacermony.jpg"
                alt="Ethiopian coffee ceremony"
                className="w-full h-[480px] object-cover rounded-3xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-lg border border-stone-100 max-w-[200px]">
                <div className="text-2xl font-bold text-amber-600 mb-1" >#1</div>
                <div className="text-sm text-stone-600 font-medium">Coffee Exporter in Africa</div>
              </div>
              <div className="absolute -top-4 -right-4 bg-amber-400 text-green-900 rounded-2xl p-4 shadow-lg">
                <div className="text-xl font-bold" >5th C.</div>
                <div className="text-xs font-medium">Origin discovered</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Festivals ── */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <div className="text-center mb-14">
            <div className="inline-flex items-center space-x-2 bg-red-100 rounded-full px-4 py-1.5 mb-4">
              <Music className="w-4 h-4 text-red-600" strokeWidth={1.5} />
              <span className="text-red-700 text-sm font-bold" >Festivals & Celebrations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 mb-3 tracking-tight" >
              A Year of <span className="text-red-600">Celebration</span>
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto font-light">
              Ethiopia's Orthodox Christian and Islamic traditions give rise to some of Africa's most spectacular festivals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Timkat', date: 'January 19–20', region: 'Nationwide',
                description: 'The Ethiopian Epiphany — a dazzling three-day festival reenacting the baptism of Jesus in the Jordan River. Priests carry the Ark of the Covenant through streets filled with white-robed pilgrims, singing, and dancing.',
                image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
                color: 'border-blue-200 bg-blue-50',
                badge: 'UNESCO Inscribed',
              },
              {
                name: 'Meskel', date: 'September 27', region: 'Addis Ababa',
                description: "The Finding of the True Cross — Ethiopia's most exuberant religious festival. A massive bonfire called Demera is lit in Meskel Square as thousands gather in a sea of yellow Adey flowers and white garments.",
                image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&q=80',
                color: 'border-yellow-200 bg-yellow-50',
                badge: 'Annual Highlight',
              },
              {
                name: 'Enkutatash', date: 'September 11', region: 'Nationwide',
                description: "Ethiopian New Year — celebrated when Queen Sheba returned from Jerusalem bearing gifts of enkutatash (jewels). Children sing and exchange flowers in a holiday that marks the end of the rainy season.",
                image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80',
                color: 'border-green-200 bg-green-50',
                badge: 'New Year',
              },
              {
                name: 'Irreecha', date: 'October', region: 'Bishoftu Lake',
                description: "The Oromo Thanksgiving festival held at the shores of Lake Hora. Hundreds of thousands come dressed in traditional attire to give thanks to Waaqa (God) for the blessings of the rain season.",
                image: 'https://images.unsplash.com/photo-1513612542904-0f8f04c3c739?w=600&q=80',
                color: 'border-emerald-200 bg-emerald-50',
                badge: 'UNESCO Inscribed',
              },
              {
                name: 'Genna', date: 'January 7', region: 'Lalibela',
                description: "Ethiopian Christmas — a spiritual and joyful feast marked by the ancient field hockey game also called Genna. In Lalibela, pilgrims dress in white shawls and attend all-night liturgical services in the rock churches.",
                image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80',
                color: 'border-red-200 bg-red-50',
                badge: 'Christmas',
              },
              {
                name: 'Harar Hyena Night', date: 'Year-round', region: 'Harar',
                description: "A unique nightly ritual where the Hyena Men of Harar hand-feed wild spotted hyenas just outside the city walls — a 500-year-old tradition believed to ward off evil spirits.",
                image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80',
                color: 'border-orange-200 bg-orange-50',
                badge: 'Unique Ritual',
              },
            ].map(fest => (
              <FestivalCard key={fest.name} {...fest} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Cuisine ── */}
      <section className="py-24 bg-stone-50">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
              {[
                { src: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&q=80', label: 'Injera & Wats' },
                { src: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80', label: 'Tej Honey Wine' },
                { src: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=400&q=80', label: 'Kitfo (Tartare)' },
                { src: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80', label: 'Tibs (Stir-fry)' },
              ].map(({ src, label }) => (
                <div key={label} className="relative rounded-2xl overflow-hidden group">
                  <img src={src} alt={label} className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-105" />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                    <p className="text-white text-xs font-bold" >{label}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center space-x-2 bg-green-100 rounded-full px-4 py-1.5 mb-5">
                <Utensils className="w-4 h-4 text-green-700" strokeWidth={1.5} />
                <span className="text-green-800 text-sm font-bold" >Ethiopian Cuisine</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-6 tracking-tight leading-tight" >
                Food as a<br />
                <span className="text-green-700">Cultural Act</span>
              </h2>
              <p className="text-stone-500 leading-relaxed mb-5 font-light">
                Ethiopian cuisine is inherently communal — meals are served on a shared platter of <em>injera</em> (spongy sourdough flatbread) topped with colorful <em>wats</em> (stews) and <em>tibs</em> (sautéed meats). You eat with your hands, and sharing food is an expression of love.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  { dish: 'Injera', desc: 'The communal flatbread — spongy, tangy, ancient' },
                  { dish: 'Doro Wat', desc: "Ethiopia's signature spicy chicken stew with hard-boiled eggs" },
                  { dish: 'Kitfo', desc: 'Minced raw beef seasoned with mitmita and niter kibbeh' },
                  { dish: 'Shiro', desc: 'Hearty chickpea stew — a beloved fasting-day staple' },
                ].map(({ dish, desc }) => (
                  <div key={dish} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-600 mt-2 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-stone-800 text-sm" >{dish}:</span>
                      <span className="text-stone-500 text-sm ml-1">{desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/tours"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-700 text-white font-bold text-sm no-underline hover:bg-green-800 transition-colors"
                >
                Book a Food Tour <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Ancient History ── */}
      <section className="py-24 bg-gradient-to-br from-stone-900 to-stone-950 text-white">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <div className="text-center mb-14">
            <div className="inline-flex items-center space-x-2 bg-white/10 rounded-full px-4 py-1.5 mb-4 border border-white/20">
              <BookOpen className="w-4 h-4 text-yellow-400" strokeWidth={1.5} />
              <span className="text-yellow-400 text-sm font-bold" >Ancient History</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight" >
              Land of Human <span className="text-yellow-400">Origins</span>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto font-light">
              Ethiopia is where humanity began — a living museum spanning 3.2 million years
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/10" />
            <div className="space-y-12">
              {[
                { year: '3.2M BC', event: 'Lucy (Dinkinesh) discovered', desc: 'Australopithecus afarensis — the oldest humanoid skeleton ever found — was unearthed in the Afar region. Ethiopia is the cradle of humankind.', side: 'left' },
                { year: '1000 BC', event: 'Kingdom of Dʿmt', desc: 'One of the earliest recorded kingdoms on the African continent, centered in Tigray and Eritrea with advanced stone architecture and agriculture.', side: 'right' },
                { year: '100 AD', event: 'The Aksumite Empire', desc: "One of the world's greatest ancient civilizations, minting coins, building 30m obelisks, and controlling trade from Rome to India.", side: 'left' },
                { year: '330 AD', event: 'Christianity Adopted', desc: "Emperor Ezana of Aksum converted to Christianity — making Ethiopia one of the first Christian nations in the world, predating Europe's adoption.", side: 'right' },
                { year: '12th C', event: "Lalibela's Rock Churches", desc: 'King Lalibela commissioned 11 monolithic churches carved entirely from single rock outcroppings — a feat of engineering called the "Eighth Wonder of the World."', side: 'left' },
                { year: '1896', event: 'Battle of Adwa', desc: "Ethiopia defeated colonial Italy in the Battle of Adwa — the only African nation to successfully resist European colonization, inspiring independence movements continent-wide.", side: 'right' },
              ].map((item, i) => (
                <div key={i} className={`lg:grid lg:grid-cols-2 lg:gap-16 items-center`}>
                  <div className={item.side === 'right' ? 'lg:order-2' : ''}>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                      <div className="text-yellow-400 text-sm font-bold mb-2" >{item.year}</div>
                      <h3 className="text-lg font-bold mb-2" >{item.event}</h3>
                      <p className="text-white/60 text-sm font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  <div className={`hidden lg:flex items-center justify-center ${item.side === 'right' ? 'lg:order-1' : ''}`}>
                    <div className="w-4 h-4 rounded-full bg-yellow-400 border-4 border-stone-900 relative z-10" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Music & Dance ── */}
      <section className="py-24 bg-white">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-purple-100 rounded-full px-4 py-1.5 mb-5">
                <Music className="w-4 h-4 text-purple-600" strokeWidth={1.5} />
                <span className="text-purple-700 text-sm font-bold" >Music & Dance</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-6 tracking-tight leading-tight" >
                Eskista & the<br />
                <span className="text-purple-600">Sounds of Ethiopia</span>
              </h2>
              <p className="text-stone-500 leading-relaxed mb-5 font-light">
                <em>Eskista</em> is Ethiopia's national dance — a mesmerizing display of rolling shoulders, bouncing chests, and trembling movements that express the full spectrum of human emotion. It is performed at weddings, celebrations, and religious feasts.
              </p>
              <p className="text-stone-500 leading-relaxed mb-8 font-light">
                Ethiopian music uses a unique pentatonic scale unlike anything in Western music. Traditional instruments include the <em>krar</em> (five-string lyre), <em>masenqo</em> (single-string fiddle), and the <em>kebero</em> drum.
              </p>
              <div className="grid grid-cols-3 gap-3">
                {['Krar (Lyre)', 'Masenqo (Fiddle)', 'Kebero (Drum)'].map(inst => (
                  <div key={inst} className="p-3 bg-purple-50 rounded-xl border border-purple-100 text-center">
                    <p className="text-xs font-bold text-purple-700" >{inst}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1604480132736-44c188fe4d20?w=700&q=80"
                alt="Ethiopian music and dance"
                className="w-full h-[440px] object-cover rounded-3xl shadow-xl"
              />
              <div className="absolute -bottom-5 -right-5 bg-purple-600 text-white rounded-2xl p-5 shadow-lg">
                <div className="text-xl font-bold" >80+</div>
                <div className="text-xs font-medium">Ethnic Groups<br />& Languages</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-4 md:px-8 lg:px-16 bg-gradient-to-r from-amber-500 to-amber-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight" >
            Experience Culture Firsthand
          </h2>
          <p className="text-white/80 text-lg mb-8 font-light">
            Join a cultural tour and witness these traditions with your own eyes
          </p>
          <Link to="/tours"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-amber-700 font-bold text-base no-underline hover:bg-amber-50 transition-colors shadow-lg"
            >
            Browse Cultural Tours <ArrowRight className="w-5 h-5" strokeWidth={2} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const FestivalCard = ({ name, date, region, description, image, color, badge }) => (
  <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 hover:-translate-y-1">
    <div className="relative overflow-hidden h-48">
      <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-stone-800 text-xs font-bold px-3 py-1 rounded-full" style={{ fontFamily: 'var(--font-heading)' }}>
        {badge}
      </div>
    </div>
    <div className="p-5">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-xl font-bold text-stone-900" style={{ fontFamily: 'var(--font-heading)' }}>{name}</h3>
      </div>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs font-bold text-green-700 bg-green-50 px-2.5 py-0.5 rounded-full" style={{ fontFamily: 'var(--font-heading)' }}>{date}</span>
        <span className="text-xs text-stone-400">{region}</span>
      </div>
      <p className="text-stone-500 text-sm leading-relaxed line-clamp-3">{description}</p>
    </div>
  </div>
);
