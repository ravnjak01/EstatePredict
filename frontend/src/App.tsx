
import './App.css'
import PredictionForm from './components/PredictionForm';
import { useEffect, useState } from 'react';
import { useTranslation } from './i18n';
import { useAuth } from './context/AuthContext';
import AuthModal from './components/AuthModal';

const getPage = () => window.location.hash === '#predict' ? 'predict' : 'home';

function App() {
  const [page, setPage] = useState(getPage);
  const [showAuthPrompt, setShowAuthPrompt] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [accountError, setAccountError] = useState('');
  const { language, setLanguage, t } = useTranslation();
  const { user, loading: authLoading, signOut } = useAuth();

  useEffect(() => {
    const handleHashChange = () => setPage(getPage());
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (nextPage: 'home' | 'predict') => {
    window.location.hash = nextPage === 'predict' ? '#predict' : '#home';
  };

  const dismissAuthModal = () => {
    setShowAuthPrompt(false);
    setAuthModalOpen(false);
  };

  const handleSignOut = async () => {
    setAccountError('');
    try {
      await signOut();
    } catch {
      setAccountError(t('signOutFailed'));
    }
  };

  useEffect(() => {
    document.title = language === 'bs'
      ? 'EstatePredict | Procjena cijene nekretnine'
      : 'EstatePredict | Property Price Prediction';
  }, [language]);

  return (
    <div className="app-shell">
      {authLoading && (
        <div className="auth-loading-screen" role="status">{t('authLoading')}</div>
      )}
      <header className="topbar">
        <button className="brand" onClick={() => navigate('home')} aria-label={t('brandHome')}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M3 11.2 12 4l9 7.2M5.5 9.8V20h13V9.8M9.5 20v-6h5v6" /></svg>
          </span>
          <span>EstatePredict</span>
        </button>
        <nav className="nav-links" aria-label={t('mainNavigation')}>
          <button className={page === 'home' ? 'nav-link active' : 'nav-link'} onClick={() => navigate('home')}>
            {t('navHome')}
          </button>
          <button className={page === 'predict' ? 'nav-link active' : 'nav-link'} onClick={() => navigate('predict')}>
            {t('navPrediction')}
          </button>
        </nav>
        <div className="nav-actions">
          {user ? (
            <div className="account-controls">
              <span className="account-name">{user.firstName}</span>
              <button className="account-button" onClick={() => void handleSignOut()}>
                {t('signOut')}
              </button>
            </div>
          ) : (
            <button className="account-button" onClick={() => setAuthModalOpen(true)}>
              {t('signIn')}
            </button>
          )}
          <button
            className="language-toggle"
            onClick={() => setLanguage(language === 'en' ? 'bs' : 'en')}
            aria-label={t('switchLanguage')}
            title={t('switchLanguage')}
          >
            {language === 'en' ? 'BS' : 'EN'}
          </button>
          <button className="nav-cta" onClick={() => navigate('predict')}>
            {t('getEstimate')}
          </button>
        </div>
      </header>

      {page === 'home' ? (
        <main>
          <section className="landing">
            <div className="landing-copy">
              <div className="eyebrow"><span /> {t('eyebrow')}</div>
              <h1>{t('heroTitleStart')} <em>{t('heroTitleEnd')}</em></h1>
              <p className="hero-lead">
                {t('heroLead')}
              </p>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => navigate('predict')}>
                  {t('predictPropertyPrice')}
                  <span aria-hidden="true">→</span>
                </button>
                <button className="text-button" onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>
                  {t('howItWorks')}
                </button>
              </div>
              
            </div>

            <div className="hero-visual" aria-label={t('modernHouse')}>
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
                  <span>{t('estimatedValue')}</span>
                  <strong>€325,000</strong>
                  <small><b>↗ 4.8%</b> {t('marketTrend')}</small>
                </div>
              </div>
            </div>
          </section>

          <section className="features" id="how-it-works">
            <div className="feature">
              <span className="feature-icon">01</span>
              <h2>{t('stepOneTitle')}</h2>
              <p>{t('stepOneText')}</p>
            </div>
            <div className="feature">
              <span className="feature-icon">02</span>
              <h2>{t('stepTwoTitle')}</h2>
              <p>{t('stepTwoText')}</p>
            </div>
            <div className="feature">
              <span className="feature-icon">03</span>
              <h2>{t('stepThreeTitle')}</h2>
              <p>{t('stepThreeText')}</p>
            </div>
          </section>
        </main>
      ) : (
        <main className="prediction-page">
          <button className="back-button" onClick={() => navigate('home')}>← {t('backHome')}</button>
          <PredictionForm />
        </main>
      )}
      {accountError && <p className="account-error" role="alert">{accountError}</p>}
      {!authLoading && !user && (showAuthPrompt || authModalOpen) && (
        <AuthModal onDismiss={dismissAuthModal} />
      )}
    </div>
  );
}
export default App
