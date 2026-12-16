import { Suspense, lazy, useEffect, useState } from 'react';
import Home from './pages/Home';
import { ErrorBoundary } from './components/ErrorBoundary';
import type { PageRoute } from './types/routes';

const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const Projects = lazy(() => import('./pages/Projects'));
const Birthday = lazy(() => import('./pages/Birthday'));
const BestFriend = lazy(() => import('./pages/BestFriend'));
const Anniversary = lazy(() => import('./pages/Anniversary'));
const Proposal = lazy(() => import('./pages/Proposal'));
const Apology = lazy(() => import('./pages/Apology'));
const PhotoPuzzle = lazy(() => import('./pages/PhotoPuzzle'));
const Girlfriend = lazy(() => import('./pages/Girlfriend'));
const WeddingFolder = lazy(() => import('./pages/wedding/WeddingFolder'));
const WeddingRickshaw = lazy(() => import('./pages/wedding/WeddingRickshaw'));
const WeddingOldDhaka = lazy(() => import('./pages/wedding/WeddingOldDhaka'));
const Eid = lazy(() => import('./pages/Eid'));

const VALID_PAGES: PageRoute[] = [
  'home',
  'projects',
  'gallery',
  'contact',
  'birthday',
  'bestfriend',
  'anniversary',
  'proposal',
  'apology',
  'photopuzzle',
  'girlfriend',
  'wedding',
  'wedding-rickshaw',
  'wedding-old-dhaka',
  'eid',
];

function getPageFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#/, '') as PageRoute;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin" />
        <p className="text-sm font-medium">লোড হচ্ছে...</p>
      </div>
    </div>
  );
}

function AppContent() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getPageFromHash);
  const [selectedRecipient, setSelectedRecipient] = useState('Nusrat');

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    const targetHash = page === 'home' ? '' : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (currentPage === 'home') {
    return <Home onNavigate={handleNavigate} />;
  }

  return (
    <Suspense fallback={<PageLoader />}>
      {currentPage === 'birthday' && <Birthday onNavigate={handleNavigate} initialName={selectedRecipient} />}
      {currentPage === 'girlfriend' && <Girlfriend onNavigate={handleNavigate} initialName={selectedRecipient} />}
      {currentPage === 'bestfriend' && <BestFriend onNavigate={handleNavigate} initialName={selectedRecipient} />}
      {currentPage === 'anniversary' && <Anniversary onNavigate={handleNavigate} initialName={selectedRecipient} />}
      {currentPage === 'proposal' && <Proposal onNavigate={handleNavigate} initialName={selectedRecipient} />}
      {currentPage === 'apology' && <Apology onNavigate={handleNavigate} initialName={selectedRecipient} />}
      {currentPage === 'photopuzzle' && <PhotoPuzzle onNavigate={handleNavigate} initialName={selectedRecipient} />}
      {currentPage === 'wedding' && <WeddingFolder onNavigate={handleNavigate} />}
      {currentPage === 'wedding-rickshaw' && <WeddingRickshaw onNavigate={handleNavigate} />}
      {currentPage === 'wedding-old-dhaka' && <WeddingOldDhaka onNavigate={handleNavigate} />}
      {currentPage === 'eid' && <Eid onNavigate={handleNavigate} initialName={selectedRecipient} />}
      {currentPage === 'gallery' && <Gallery onNavigate={handleNavigate} />}
      {currentPage === 'contact' && <Contact onNavigate={handleNavigate} />}
      {currentPage === 'projects' && (
        <Projects
          onNavigate={handleNavigate}
          initialRecipientName={selectedRecipient}
          onRecipientNameChange={setSelectedRecipient}
        />
      )}
    </Suspense>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
