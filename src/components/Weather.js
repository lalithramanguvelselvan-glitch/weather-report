import { useState } from "react";
import axios from "axios";

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const searchWeather = async (event) => {
    event.preventDefault();
    const cityName = city.trim();

    if (!cityName) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    if (!API_KEY || API_KEY === "YOUR_OPENWEATHERMAP_API_KEY") {
      setError("Add your OpenWeatherMap API key to the .env file, then restart the app.");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather",
        {
          params: {
            q: cityName,
            appid: API_KEY,
            units: "metric"
          }
        }
      );
      setWeather(response.data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError("City not found. Check the spelling and try again.");
      } else if (err.response?.status === 401) {
        setError("The API key is invalid or not active yet. Check your key and try again.");
      } else {
        setError("Unable to get weather data. Check your internet connection and try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="weather-panel" aria-label="Weather search">
      <div className="panel-heading">
        <div>
          <p className="panel-kicker">CURRENT WEATHER</p>
          <h2>Find your city</h2>
        </div>
        <span className="panel-sun" aria-hidden="true">☼</span>
      </div>

      <form className="search-form" onSubmit={searchWeather}>
        <label className="sr-only" htmlFor="city-search">City name</label>
        <input
          id="city-search"
          type="text"
          placeholder="Enter city name (e.g. Chennai)"
          value={city}
          onChange={(event) => setCity(event.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p className="message error-message" role="alert">{error}</p>}

      {loading && <p className="message loading-message" role="status">Getting the latest weather...</p>}

      {weather && (
        <div className="weather-result" aria-live="polite">
          <div className="result-location">
            <div>
              <h3>{weather.name}, {weather.sys.country}</h3>
              <p>{new Date(weather.dt * 1000).toLocaleString()}</p>
            </div>
            <img
              className="weather-icon"
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt={weather.weather[0].description}
            />
          </div>

          <div className="temperature-row">
            <p className="temperature">{Math.round(weather.main.temp)}<span>°C</span></p>
            <p className="condition">{weather.weather[0].description}</p>
          </div>

          <div className="weather-details">
            <div className="detail-card">
              <span className="detail-icon">🌡️</span>
              <span className="detail-label">Feels like</span>
              <strong>{Math.round(weather.main.feels_like)}°C</strong>
            </div>
            <div className="detail-card">
              <span className="detail-icon">💧</span>
              <span className="detail-label">Humidity</span>
              <strong>{weather.main.humidity}%</strong>
            </div>
            <div className="detail-card">
              <span className="detail-icon">💨</span>
              <span className="detail-label">Wind speed</span>
              <strong>{weather.wind.speed} m/s</strong>
            </div>
          </div>
        </div>
      )}

      {!weather && !error && !loading && (
        <div className="empty-state">
          <span aria-hidden="true">🌤️</span>
          <p>Enter a city above to view its weather report.</p>
        </div>
      )}
    </section>
  );
}

export default Weather;
