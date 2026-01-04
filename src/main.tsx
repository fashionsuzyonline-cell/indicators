import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Performance: Measure initial render time
const startTime = performance.now();

const root = createRoot(document.getElementById('root')!);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Log initial render time in development
if (import.meta.env.DEV) {
  requestAnimationFrame(() => {
    const endTime = performance.now();
    console.log(`[Performance] Initial render: ${(endTime - startTime).toFixed(2)}ms`);
  });
}

// Report Web Vitals in production
if (import.meta.env.PROD) {
  // Dynamic import to keep it out of initial bundle
  import('@/utils/performance').then(({ measureWebVitals }) => {
    measureWebVitals((metric) => {
      // Send to analytics service
      console.log('[Web Vitals]', metric);
    });
  });
}
