import React, { lazy, Suspense } from 'react';
import { useApp } from './context/AppContext.jsx';
import { useSmoothScrollToTop } from './utils/useSmoothScrollToTop.js';
import { Navbar } from './components/common/Navbar.jsx';
import { Footer } from './components/common/Footer.jsx';
import { Alert } from './components/common/Alert.jsx';
import { HomePage } from './pages/onboarding/HomePage.jsx';

const pages = {
  home: HomePage,
  category: lazy(() => import('./pages/onboarding/CategorySelectPage.jsx')),
  form: lazy(() => import('./pages/onboarding/ProfileFormPage.jsx')),
  summary: lazy(() => import('./pages/onboarding/SummaryPage.jsx')),
  dashboard: lazy(() => import('./pages/onboarding/DashboardPage.jsx')),
  learning: lazy(() => import('./pages/learning/LearningPage.jsx')),
  journey: lazy(() => import('./pages/journey/JourneyPage.jsx')),
  simulation: lazy(() => import('./pages/simulation/SimulationPage.jsx')),
};

export function App() {
  const { currentPage, isStorageWarningVisible } = useApp();
  const Page = pages[currentPage] || HomePage;

  // Auto smooth scroll ke paling atas saat halaman utama berganti
  useSmoothScrollToTop([currentPage]);

  return (
    <>
      <a href="#main-content" className="skip-link" onClick={event => {
        event.preventDefault();
        document.getElementById('main-content')?.focus();
      }}>Lewati ke konten utama</a>
      <Navbar />

      <main id="main-content" tabIndex={-1} className={`app-main ${currentPage === 'home' ? 'app-main-home' : ''}`}>
        {isStorageWarningVisible && (
          <div className="page-container">
            <Alert
              type="warning"
              message="Penyimpanan lokal (localStorage) tidak tersedia atau diblokir di peramban Anda. Aplikasi tetap dapat digunakan, namun catatan progres belajar tidak akan tersimpan setelah tab ditutup."
            />
          </div>
        )}

        <div key={currentPage} className="page-transition-enter">
          <Suspense fallback={<p role="status" className="wrap loading">Memuat halaman…</p>}>
            <Page />
          </Suspense>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default App;
