import { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HeroFlightNetworkBackground } from './components/HeroFlightNetworkBackground';
import { Navbar, PageId } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { ConsultationPage } from './pages/ConsultationPage';
import { DestinationsPage, DestinationRegionId } from './pages/DestinationsPage';
import { HomePage } from './pages/HomePage';
import { PartnersPage } from './pages/PartnersPage';
import { ScholarshipsPage } from './pages/ScholarshipsPage';
import { ServicesPage } from './pages/ServicesPage';
import { StoriesPage } from './pages/StoriesPage';

const VALID_PAGES: PageId[] = [
  'home',
  'destinations',
  'services',
  'scholarships',
  'partners',
  'about',
  'stories',
  'contact',
  'admin',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [destinationPreselect, setDestinationPreselect] =
    useState<DestinationRegionId>('all');

  useEffect(() => {
    const handleHashChange = () => {
      const next = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(next)) {
        setCurrentPage(next);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    if (page !== 'destinations') {
      setDestinationPreselect('all');
    }
    setCurrentPage(page);
    window.location.hash = page;
    if (page === 'about') {
      window.setTimeout(() => {
        const el = document.getElementById('about');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDestination = (destId: DestinationRegionId) => {
    setDestinationPreselect(destId);
  };

  const activeHomeView = currentPage === 'home';

  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-x-clip bg-transparent text-slate-100">
      <HeroFlightNetworkBackground />
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <ScrollProgressBar />

      <main className="flex-1 bg-transparent">
        <ErrorBoundary onReset={() => handleNavigate('home')}>
          <div key={currentPage} className="animate-page-enter">
            {activeHomeView && (
              <HomePage
                onNavigate={handleNavigate}
                onSelectDestination={handleSelectDestination}
              />
            )}
            {currentPage === 'services' && (
              <ServicesPage onNavigate={handleNavigate} />
            )}
            {currentPage === 'scholarships' && (
              <ScholarshipsPage onNavigate={handleNavigate} />
            )}
            {currentPage === 'partners' && (
              <PartnersPage
                onNavigate={handleNavigate}
                onSelectDestination={handleSelectDestination}
              />
            )}
            {currentPage === 'destinations' && (
              <DestinationsPage
                key={destinationPreselect}
                initialRegion={destinationPreselect}
                onNavigate={handleNavigate}
              />
            )}
            {currentPage === 'stories' && (
              <StoriesPage onNavigate={handleNavigate} />
            )}
            {currentPage === 'about' && (
              <AboutPage onNavigate={handleNavigate} />
            )}
            {currentPage === 'contact' && <ConsultationPage />}
            {currentPage === 'admin' && <AdminDashboardPage />}
          </div>
        </ErrorBoundary>
      </main>

      <Footer onNavigate={handleNavigate} />
      <WhatsAppButton />
    </div>
  );
}
