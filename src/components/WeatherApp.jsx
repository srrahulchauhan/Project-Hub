// =============================================
// WeatherApp.jsx — Real-time Weather Application
// =============================================
// Yeh component ek weather app hai jo FREE public API use karta hai.
// No API key required!
//
// Kaise kaam karta hai:
//   Step 1: User city name type karta hai
//   Step 2: Open-Meteo Geocoding API se city ke coordinates milte hain (lat/lon)
//   Step 3: Un coordinates se weather data milta hai (temperature, humidity, wind)
//   Step 4: Data display hota hai

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Icons
import { ArrowLeft, Cloud, Search, Droplets, Wind, MapPin } from 'lucide-react';

const WeatherApp = () => {
  // city: Input field ki value (user ne jo type kiya)
  const [city, setCity] = useState('');

  // weather: API se aaya hua weather data object
  // null matlab abhi koi data nahi
  const [weather, setWeather] = useState(null);

  // loading: API call chal raha hai ya nahi — button disable karne ke liye
  const [loading, setLoading] = useState(false);

  // error: Koi galti hui toh error message yahan store hoga
  const [error, setError] = useState('');

  // -----------------------------------------------
  // fetchWeather: Form submit hone par weather data laata hai
  // async function hai kyunki API calls time leta hai
  // -----------------------------------------------
  const fetchWeather = async (e) => {
    e.preventDefault(); // Page reload rokna
    if (!city.trim()) return; // Khali input ignore karo

    setLoading(true);  // Loading shuru
    setError('');       // Purana error clear karo

    try {
      // ---- STEP 1: City ka naam se lat/lon nikalo ----
      // Open-Meteo Geocoding API — FREE, no key needed
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`
      );
      const geoData = await geoRes.json();

      // Agar city nahi mili
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City not found');
      }

      const location = geoData.results[0]; // Pehla result lo

      // ---- STEP 2: Coordinates se weather data lo ----
      // Open-Meteo Weather API — FREE, no key needed
      // current=... → sirf yeh values chahiye
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`
      );
      const weatherData = await weatherRes.json();

      // ---- STEP 3: Data ko state mein store karo ----
      setWeather({
        city: location.name,          // City ka naam (as returned by API)
        country: location.country,    // Country ka naam
        temp: weatherData.current.temperature_2m,          // Temperature in °C
        humidity: weatherData.current.relative_humidity_2m, // Humidity in %
        wind: weatherData.current.wind_speed_10m,           // Wind speed in km/h
        code: weatherData.current.weather_code              // Weather condition code
      });

    } catch (err) {
      // Koi bhi error aaye → message dikhao
      setError('Could not fetch weather data. Please try another city.');
      setWeather(null); // Purana weather data clear karo
    } finally {
      // Try ya catch kuch bhi ho — loading band karo
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <Link to="/" className="btn-back">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <h2>Weather App</h2>
      </div>

      <div className="app-wrapper">
        {/* Search Form — City name input + Search button */}
        <form onSubmit={fetchWeather} style={{ display: 'flex', gap: '10px', marginBottom: '2rem' }}>
          <input
            type="text"
            className="input-field"
            style={{ marginBottom: 0 }}
            placeholder="Enter city name (e.g., London, Tokyo)..."
            value={city}
            onChange={(e) => setCity(e.target.value)} // Controlled input
          />
          {/* Loading hone par button disable aur text change */}
          <button type="submit" className="btn" disabled={loading} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            {loading ? 'Searching...' : <><Search size={16} /> Search</>}
          </button>
        </form>

        {/* Error message — sirf tab dikhao jab error ho */}
        {error && <div style={{ color: '#ef4444', textAlign: 'center', padding: '1rem' }}>{error}</div>}

        {/* Default State — koi search nahi hua abhi tak */}
        {!weather && !error && !loading && (
          <div style={{ textAlign: 'center', color: 'var(--text-light)', padding: '2rem 0' }}>
            <Cloud size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
            <p>Search for a city to see the current weather</p>
          </div>
        )}

        {/* Weather Result Card — sirf tab dikhao jab data aaya ho */}
        {weather && (
          <div style={{ textAlign: 'center' }}>
            {/* City aur Country name */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '1rem', color: 'var(--text-light)' }}>
              <MapPin size={18} />
              <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{weather.city}, {weather.country}</h3>
            </div>

            {/* Big Temperature Display — Math.round() se decimal hat'ta hai */}
            <div style={{ fontSize: '4rem', fontWeight: '700', color: 'var(--primary-color)', marginBottom: '2rem' }}>
              {Math.round(weather.temp)}°C
            </div>

            {/* Humidity aur Wind Speed — neeche two columns mein */}
            <div style={{ display: 'flex', justifyContent: 'space-around', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              {/* Humidity Column */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <Droplets size={24} color="var(--primary-color)" />
                <span style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Humidity</span>
                <strong>{weather.humidity}%</strong>
              </div>
              {/* Wind Speed Column */}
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
