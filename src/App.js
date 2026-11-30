import Weather from "./components/Weather";

function App() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Weather Report home">
          <span className="brand-icon">☀</span>
          <span>Weather<span className="brand-light">Report</span></span>
        </a>
        <span className="topbar-note">LIVE WEATHER UPDATES</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">YOUR DAILY WEATHER GUIDE</p>
          <h1>Weather, wherever<br />you are.</h1>
          <p className="intro">
            Search for a city to see its current temperature and weather conditions.
          </p>
        </div>
        <Weather />
      </section>

      <footer className="footer">
        <span>Weather Report</span>
        <span>Current conditions powered by OpenWeatherMap</span>
      </footer>
    </main>
  );
}

export default App;
