const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const weatherService = {
  async getCurrentWeather(city = 'Addis Ababa') {
    try {
      const response = await fetch(
        `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!response.ok) throw new Error('Weather data not found');
      return await response.json();
    } catch (error) {
      console.error('Weather API error:', error);
      throw error;
    }
  },

  async getForecast(city = 'Addis Ababa') {
    try {
      const response = await fetch(
        `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric&cnt=40`
      );
      if (!response.ok) throw new Error('Forecast data not found');
      const data = await response.json();
      // Group forecast by day
      const dailyData = data.list.filter((item, index) => index % 8 === 0).slice(0, 5);
      return dailyData;
    } catch (error) {
      console.error('Forecast API error:', error);
      throw error;
    }
  },

  async getWeatherByCoords(lat, lon) {
    try {
      const response = await fetch(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      if (!response.ok) throw new Error('Weather data not found');
      return await response.json();
    } catch (error) {
      console.error('Weather API error:', error);
      throw error;
    }
  }
};

export const getWeatherIcon = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

export const formatTemp = (temp) => {
  return `${Math.round(temp)}°C`;
};

export const formatDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

export const ETHIOPIAN_CITIES = [
  { name: 'Addis Ababa', region: 'Capital' },
  { name: 'Lalibela', region: 'Amhara' },
  { name: 'Gondar', region: 'Amhara' },
  { name: 'Axum', region: 'Tigray' },
  { name: 'Bahir Dar', region: 'Amhara' },
  { name: 'Hawassa', region: 'Sidama' },
  { name: 'Dire Dawa', region: 'East' },
  { name: 'Jimma', region: 'Oromia' },
  { name: 'Harar', region: 'Harari' },
  { name: 'Mekele', region: 'Tigray' },
];
