import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Cloud, Search, Droplets, Wind, MapPin } from 'lucide-react';

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError('');
    
    try {
      // First get coordinates for the city using geocoding API
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
      const geoData = await geoRes.json();
      
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City not found');
      }

      const location = geoData.results[0];
      
      // Then fetch weather using coordinates
      const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`);
      const weatherData = await weatherRes.json();

      setWeather({
        city: location.name,
        country: location.country,
        temp: weatherData.current.temperature_2m,
        humidity: weatherData.current.relative_humidity_2m,
        wind: weatherData.current.wind_speed_10m,
        code: weatherData.current.weather_code
      });
    } catch (err) {
      setError('Could not fetch weather data. Please try another city.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <Link to="/" className="btn-back">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <h2>Weather App</h2>
      </div>

      <div className="app-wrapper">
        <form onSubmit={fetchWeather} style={{ display: 'flex', gap: '10px', marginBottom: '2rem' }}>
          <input 
            type="text" 
            className="input-field" 
            style={{ marginBottom: 0 }}
            placeholder="Enter city name (e.g., London, Tokyo)..." 
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit" className="btn" disabled={loading} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            {loading ? 'Searching...' : <><Search size={16} /> Search</>}
          </button>
        </form>

        {error && <div style={{ color: '#ef4444', textAlign: 'center', padding: '1rem' }}>{error}</div>}

        {!weather && !error && !loading && (
          <div style={{ textAlign: 'center', color: 'var(--text-light)', padding: '2rem 0' }}>
            <Cloud size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
            <p>Search for a city to see the current weather</p>
          </div>
        )}

        {weather && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '1rem', color: 'var(--text-light)' }}>
              <MapPin size={18} />
              <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{weather.city}, {weather.country}</h3>
            </div>
            
            <div style={{ fontSize: '4rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '2rem' }}>
              {Math.round(weather.temp)}°C
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-around', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <Droplets size={24} color="var(--primary-color)" />
                <span style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Humidity</span>
                <strong>{weather.humidity}%</strong>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <Wind size={24} color="var(--primary-color)" />
                <span style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Wind Speed</span>
                <strong>{weather.wind} km/h</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;
