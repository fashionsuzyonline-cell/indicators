import { Suspense, lazy, memo } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { PerformanceMonitor } from '@/components/PerformanceMonitor';
import './App.css';

// Lazy load pages for code splitting
// Each page becomes a separate chunk loaded on demand
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const Analytics = lazy(() => import('@/pages/Analytics'));
const Settings = lazy(() => import('@/pages/Settings'));

/**
 * Navigation component with active state styling
 * Memoized to prevent re-renders when route changes
 */
const Navigation = memo(function Navigation() {
  return (
    <nav className="main-nav">
      <div className="nav-brand">
        <span className="brand-icon">📊</span>
        <span className="brand-name">Indicators</span>
      </div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/analytics" className={({ isActive }) => isActive ? 'active' : ''}>
            Analytics
          </NavLink>
        </li>
        <li>
          <NavLink to="/settings" className={({ isActive }) => isActive ? 'active' : ''}>
            Settings
          </NavLink>
        </li>
      </ul>
    </nav>
  );
});

/**
 * Loading fallback for lazy-loaded routes
 */
function PageLoader() {
  return (
    <div className="page-loader">
      <LoadingSpinner size="lg" label="Loading page..." />
    </div>
  );
}

/**
 * Main App component
 * - Uses React Router for client-side routing
 * - Implements lazy loading with Suspense for code splitting
 * - Includes performance monitoring in development
 */
function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navigation />
        <main className="main-content">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </Suspense>
        </main>
        <PerformanceMonitor />
      </div>
    </BrowserRouter>
  );
}

export default App;
