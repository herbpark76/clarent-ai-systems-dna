import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import HomePage, { BuildPage } from './pages/HomePage';
import ErrorBoundary from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';
import { Loader2 } from 'lucide-react';

function lazyRetry<C extends ComponentType<object>>(
  factory: () => Promise<{ default: C }>,
): LazyExoticComponent<C> {
  return lazy(() =>
    factory().catch((err) => {
      const KEY = '__vite_retry_ts';
      const stored = sessionStorage.getItem(KEY);
      const now = Date.now();
      if (!stored || now - parseInt(stored, 10) > 10_000) {
        sessionStorage.setItem(KEY, String(now));
        window.location.reload();
      }
      throw err;
    }),
  );
}

const ArticlePage = lazyRetry(() => import('./components/ArticlePage'));
const ConceptPage = lazyRetry(() => import('./components/ConceptPage'));
const AdminSignalDesk = lazyRetry(() => import('./pages/AdminSignalDesk'));
const AdminSubscribers = lazyRetry(() => import('./pages/AdminSubscribers'));
const SignalDeskPage = lazyRetry(() => import('./pages/SignalDeskPage'));
const EntryDetailPage = lazyRetry(() => import('./pages/EntryDetailPage'));
const LabsPage = lazyRetry(() => import('./pages/LabsPage'));
const UseCasesPage = lazyRetry(() => import('./pages/UseCasesPage'));
const ModelsPage = lazyRetry(() => import('./pages/ModelsPage'));
const RiskPage = lazyRetry(() => import('./pages/RiskPage'));
const NotFoundPage = lazyRetry(() => import('./pages/NotFoundPage'));
const LearnPortal = lazyRetry(() => import('./pages/LearnPortal'));
const ContactPage = lazyRetry(() => import('./pages/ContactPage'));
const PrivacyPage = lazyRetry(() => import('./pages/PrivacyPage'));
const UnsubscribePage = lazyRetry(() => import('./pages/UnsubscribePage'));
const PathwayPage = lazyRetry(() => import('./pages/PathwayPage'));
const PlaybookPage = lazyRetry(() => import('./pages/PlaybookPage'));
const FamilySafetyCardPage = lazyRetry(() => import('./pages/FamilySafetyCardPage'));
const FirstFiveMinutesPage = lazyRetry(() => import('./pages/FirstFiveMinutesPage'));
const GuidesPage = lazyRetry(() => import('./pages/GuidesPage'));
const GuideTrackPage = lazyRetry(() => import('./pages/GuideTrackPage'));
const GuideLessonPage = lazyRetry(() => import('./pages/GuideLessonPage'));

function PageLoader() {
  return (
    <div className="min-h-screen bg-[#080c14] flex items-center justify-center">
      <Loader2 className="w-6 h-6 text-white/30 animate-spin" />
    </div>
  );
}

const withBoundary = (el: React.ReactNode) => (
  <ErrorBoundary>
    <Suspense fallback={<PageLoader />}>{el}</Suspense>
  </ErrorBoundary>
);

const withSuspense = (el: React.ReactNode) => (
  <Suspense fallback={<PageLoader />}>{el}</Suspense>
);

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/build" element={<BuildPage />} />
        <Route path="/articles/:slug" element={withSuspense(<ArticlePage />)} />
        <Route path="/concepts/:slug" element={withSuspense(<ConceptPage />)} />
        <Route path="/admin/signal-desk" element={withSuspense(<AdminSignalDesk />)} />
        <Route path="/admin/subscribers" element={withSuspense(<AdminSubscribers />)} />
        <Route path="/signal-desk" element={withSuspense(<SignalDeskPage />)} />
        <Route path="/signal-desk/:slug" element={withSuspense(<EntryDetailPage />)} />
        <Route path="/guides" element={withSuspense(<GuidesPage />)} />
        <Route path="/guides/adults-60-plus" element={withSuspense(<PathwayPage />)} />
        <Route path="/guides/playbook" element={withSuspense(<PlaybookPage />)} />
        <Route path="/guides/family-safety-card" element={withSuspense(<FamilySafetyCardPage />)} />
        <Route path="/guides/first-5-minutes" element={withSuspense(<FirstFiveMinutesPage />)} />
        <Route path="/guides/:track" element={withSuspense(<GuideTrackPage />)} />
        <Route path="/guides/:track/:lesson" element={withSuspense(<GuideLessonPage />)} />
        <Route path="/labs" element={withSuspense(<LabsPage />)} />
        <Route path="/use-cases" element={withSuspense(<UseCasesPage />)} />
        <Route path="/models" element={withSuspense(<ModelsPage />)} />
        <Route path="/risk" element={withSuspense(<RiskPage />)} />
        <Route path="/learn" element={withBoundary(<LearnPortal />)} />
        <Route path="/contact" element={withSuspense(<ContactPage />)} />
        <Route path="/privacy" element={withSuspense(<PrivacyPage />)} />
        <Route path="/unsubscribe" element={withSuspense(<UnsubscribePage />)} />
        <Route path="*" element={withSuspense(<NotFoundPage />)} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}
