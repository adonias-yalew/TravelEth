import { useState, useEffect } from 'react';
import { Search, MapPin, Wind, Droplets, Sun, Cloud, CloudRain, CloudSnow, CloudLightning, Thermometer, Eye, Navigation, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { fontHeading } from '../styles/theme.js';
import { weatherService, getWeatherIcon, formatTemp, formatDate, ETHIOPIAN_CITIES } from '../services/weatherService.js';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const WeatherIcon = ({ condition, className = 'w-6 h-6' }) => {
  const icons = {
    Clear: <Sun className={`${className} text-yellow-400`} />,
    Clouds: <Cloud className={`${className} text-gray-400`} />,
    Rain: <CloudRain className={`${className} text-blue-400`} />,
    Snow: <CloudSnow className={`${className} text-blue-200`} />,
    Thunderstorm: <CloudLightning className={`${className} text-purple-400`} />,
    Drizzle: <CloudRain className={`${className} text-blue-300`} />,
    Mist: <Cloud className={`${className} text-gray-300`} />,
    Fog: <Cloud className={`${className} text-gray-300`} />,
    Haze: <Sun className={`${className} text-yellow-200`} />,
  };
  return icons[condition] || <Sun className={`${className} text-yellow-400`} />;
};

export default function Weather() {
  const [currentCity, setCurrentCity] = useState('Addis Ababa');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const [weatherData, forecastData] = await Promise.all([
        weatherService.getCurrentWeather(city),
        weatherService.getForecast(city)
      ]);
      setCurrentWeather(weatherData);
      setForecast(forecastData);
      setCurrentCity(city);
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather('Addis Ababa');
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      fetchWeather(searchQuery.trim());
      setSearchQuery('');
    }
  };

  const handleCitySelect = (city) => {
    fetchWeather(city);
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar forceScrolled />

      {/* Hero Section */}
      <section className="relative pt-0 min-h-[45vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1400&q=80"
            alt="Ethiopia Weather"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
        </div>

        <div className="relative z-10 w-full px-4 md:px-8 lg:px-16 pb-16 pt-32">
          <div className="inline-flex items-center space-x-2 bg-blue-500/20 backdrop-blur-sm rounded-full px-4 py-2 mb-5 border border-blue-400/30">
            <Cloud className="w-4 h-4 text-blue-300" strokeWidth={1.5} />
            <span className={`text-blue-200 text-sm font-semibold ${fontHeading}`}>Live Weather Updates</span>
          </div>
          <h1 className={`text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 leading-tight tracking-tight max-w-3xl ${fontHeading}`}>
            Ethiopian<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
              Weather Forecast
            </span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl font-light">
            Real-time weather information for destinations across Ethiopia. Plan your adventure with accurate forecasts.
          </p>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-12 bg-white border-b border-stone-100">
        <div className="w-full px-4 md:px-8 lg:px-16">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for a city in Ethiopia..."
                className={`w-full px-6 py-4 pl-14 pr-32 rounded-2xl text-stone-700 placeholder:text-stone-400 ${fontHeading}`}
              />
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
              <Button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2"
              >
                Search
              </Button>
            </div>
          </form>

          {/* Popular Cities */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {ETHIOPIAN_CITIES.map(({ name, region }) => (
              <Button
                key={name}
                onClick={() => handleCitySelect(name)}
                variant={currentCity === name ? 'default' : 'outline'}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${fontHeading}`}
              >
                <MapPin className="w-3.5 h-3.5" />
                {name}
                <span className="text-xs opacity-70">({region})</span>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Weather Content */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="animate-spin w-10 h-10 border-3 border-green-700 border-t-transparent rounded-full" />
          </div>
        ) : error ? (
          <div className="max-w-xl mx-auto text-center py-16 bg-red-50 rounded-2xl border border-red-100">
            <CloudRain className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <p className={`text-red-700 font-semibold mb-2 ${fontHeading}`}>{error}</p>
            <Button
              onClick={() => fetchWeather('Addis Ababa')}
              className="mt-4"
            >
              Try Again
            </Button>
          </div>
        ) : currentWeather ? (
          <div className="max-w-6xl mx-auto">
            {/* Current Weather Card */}
            <div className="bg-gradient-to-br from-green-700 to-green-800 rounded-3xl p-8 md:p-12 text-white mb-12 shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-5 h-5 text-green-300" />
                    <span className={`text-lg font-medium text-green-100 ${fontHeading}`}>{currentWeather.name}, Ethiopia</span>
                  </div>
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={getWeatherIcon(currentWeather.weather[0].icon)}
                      alt={currentWeather.weather[0].description}
                      className="w-20 h-20"
                    />
                    <div>
                      <div className={`text-6xl md:text-7xl font-bold ${fontHeading}`}>{formatTemp(currentWeather.main.temp)}</div>
                      <div className={`text-xl text-green-100 capitalize ${fontHeading}`}>{currentWeather.weather[0].description}</div>
                    </div>
                  </div>
                  <p className="text-green-100/80 text-sm">
                    Feels like {formatTemp(currentWeather.main.feels_like)} • Updated {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Wind className="w-5 h-5 text-green-300" />
                      <span className="text-green-200 text-sm font-medium">Wind</span>
                    </div>
                    <div className={`text-2xl font-bold ${fontHeading}`}>{Math.round(currentWeather.wind.speed * 3.6)} km/h</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets className="w-5 h-5 text-green-300" />
                      <span className="text-green-200 text-sm font-medium">Humidity</span>
                    </div>
                    <div className={`text-2xl font-bold ${fontHeading}`}>{currentWeather.main.humidity}%</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Eye className="w-5 h-5 text-green-300" />
                      <span className="text-green-200 text-sm font-medium">Visibility</span>
                    </div>
                    <div className={`text-2xl font-bold ${fontHeading}`}>{(currentWeather.visibility / 1000).toFixed(1)} km</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Thermometer className="w-5 h-5 text-green-300" />
                      <span className="text-green-200 text-sm font-medium">Pressure</span>
                    </div>
                    <div className={`text-2xl font-bold ${fontHeading}`}>{currentWeather.main.pressure} hPa</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 5-Day Forecast */}
            <div className="mb-12">
              <h2 className={`text-2xl font-bold text-stone-800 mb-6 ${fontHeading}`}>5-Day Forecast</h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {forecast.map((day, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
                  >
                    <div className={`text-sm font-medium text-stone-500 mb-3 ${fontHeading}`}>
                      {index === 0 ? 'Today' : formatDate(day.dt)}
                    </div>
                    <div className="flex flex-col items-center">
                      <img
                        src={getWeatherIcon(day.weather[0].icon)}
                        alt={day.weather[0].description}
                        className="w-14 h-14 mb-2"
                      />
                      <div className={`text-2xl font-bold text-stone-800 ${fontHeading}`}>{formatTemp(day.main.temp)}</div>
                      <div className="text-sm text-stone-500 capitalize text-center">{day.weather[0].description}</div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-stone-100 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <Wind className="w-3.5 h-3.5 text-stone-400" />
                        <span className="text-stone-600">{Math.round(day.wind.speed * 3.6)} km/h</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <Droplets className="w-3.5 h-3.5 text-stone-400" />
                        <span className="text-stone-600">{day.main.humidity}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Tips */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-100">
              <h3 className={`text-xl font-bold text-stone-800 mb-4 ${fontHeading}`}>Weather Travel Tips</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <Sun className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className={`font-semibold text-stone-800 mb-1 ${fontHeading}`}>Best Time to Visit</h4>
                    <p className="text-sm text-stone-600">October to May offers dry weather ideal for trekking and sightseeing.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Thermometer className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className={`font-semibold text-stone-800 mb-1 ${fontHeading}`}>Climate Variations</h4>
                    <p className="text-sm text-stone-600">Highlands are cool (15-20°C), lowlands can reach 35°C+.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CloudRain className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className={`font-semibold text-stone-800 mb-1 ${fontHeading}`}>Rainy Season</h4>
                    <p className="text-sm text-stone-600">June to September brings heavy rains, especially in the highlands.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-r from-green-700 to-green-800">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className={`text-3xl font-bold mb-4 ${fontHeading}`}>Ready to Explore Ethiopia?</h2>
          <p className="text-green-100 mb-8 max-w-2xl mx-auto">
            Check our curated tours and experience the best of Ethiopia's landscapes, history, and culture.
          </p>
          <a
            href="/tours"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-green-700 font-bold rounded-full hover:bg-green-50 transition-colors"
          >
            Browse Tours <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
