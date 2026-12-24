
import './App.css'
import PredictionForm from './components/PredictionForm';
import { useEffect, useState } from 'react';

const getPage = () => window.location.hash === '#predict' ? 'predict' : 'home';

function App() {
  const [page, setPage] = useState(getPage);

  useEffect(() => {
    const handleHashChange = () => setPage(getPage());
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (nextPage: 'home' | 'predict') => {
    window.location.hash = nextPage === 'predict' ? '#predict' : '#home';
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => navigate('home')} aria-label="EstatePredict home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M3 11.2 12 4l9 7.2M5.5 9.8V20h13V9.8M9.5 20v-6h5v6" /></svg>
          </span>
          <span>EstatePredict</span>
        </button>
        <nav className="nav-links" aria-label="Main navigation">
          <button className={page === 'home' ? 'nav-link active' : 'nav-link'} onClick={() => navigate('home')}>
            Home
          </button>
          <button className={page === 'predict' ? 'nav-link active' : 'nav-link'} onClick={() => navigate('predict')}>
            Price prediction
          </button>
        </nav>
        <button className="nav-cta" onClick={() => navigate('predict')}>
          Get estimate
        </button>
      </header>

      {page === 'home' ? (
        <main>
          <section className="landing">
            <div className="landing-copy">
              <div className="eyebrow"><span /> Smart property valuation</div>
              <h1>Know your property's <em>true value.</em></h1>
              <p className="hero-lead">
                Get an accurate, data-informed price estimate in seconds. Built for buyers, sellers, and professionals.
              </p>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => navigate('predict')}>
                  Predict property price
                  <span aria-hidden="true">→</span>
                </button>
                <button className="text-button" onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>
                  How it works
                </button>
              </div>
              
            </div>

            <div className="hero-visual" aria-label="Modern house">
              <div className="house-card">
                <div className="sun" />
                <svg className="house-line" viewBox="0 0 520 420" aria-hidden="true">
                  <path d="M90 370V190L260 70l170 120v180" />
                  <path d="M58 190h404" />
                  <path d="M210 370V230h100v140M120 370h280" />
                  <path d="M237 230h46v52h-46zM237 296h46v74h-46z" />
                  <path d="M95 250h80v120H95zM345 250h80v120h-80z" />
                  <path d="M112 270h46v38h-46zM362 270h46v38h-46z" />
                  <path d="M40 370h440" />
                </svg>
                <div className="estimate-card">
                  <span>Estimated value</span>
                  <strong>€325,000</strong>
                  <small><b>↗ 4.8%</b> market trend</small>
                </div>
              </div>
            </div>
          </section>

          <section className="features" id="how-it-works">
            <div className="feature">
              <span className="feature-icon">01</span>
              <h2>Enter property details</h2>
              <p>Add the location, size, rooms, and key features of the property.</p>
            </div>
            <div className="feature">
              <span className="feature-icon">02</span>
              <h2>We analyze the market</h2>
              <p>Our model compares your inputs with relevant property data.</p>
            </div>
            <div className="feature">
              <span className="feature-icon">03</span>
              <h2>Receive an estimate</h2>
              <p>Get a clear price and price-per-square-meter prediction instantly.</p>
            </div>
          </section>
        </main>
      ) : (
        <main className="prediction-page">
          <button className="back-button" onClick={() => navigate('home')}>← Back to home</button>
          <PredictionForm />
        </main>
      )}
    </div>
  );
}
export default App
