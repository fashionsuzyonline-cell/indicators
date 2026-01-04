# Indicators Dashboard

A performance-optimized React dashboard for displaying and managing real-time indicators. Built with React 19, TypeScript, and Vite, this project demonstrates best practices for bundle size optimization, load times, and runtime performance.

## 🚀 Performance Features

### Bundle Size Optimization

- **Code Splitting**: Routes are lazily loaded using `React.lazy()` and `Suspense`, creating separate chunks for each page
- **Tree Shaking**: Vite's Rollup-based build removes unused code automatically
- **Manual Chunk Splitting**: Vendor libraries (React, React Router) are split into separate cacheable chunks
- **Compression**: Gzip and Brotli compression for production builds
- **Terser Minification**: Aggressive minification with console removal in production

### Load Time Optimization

- **Preconnect & Preload**: Critical resources are preloaded for faster initial paint
- **Font Loading Strategy**: Non-blocking font loading with fallbacks
- **CSS Code Splitting**: CSS is split alongside JavaScript chunks
- **Modern Build Target**: ES2020 target for smaller bundles on modern browsers

### Runtime Performance

- **Virtual List**: Efficiently renders 10,000+ items by only rendering visible rows
- **React.memo**: Components are memoized with custom comparison functions
- **useMemo/useCallback**: Expensive computations and callbacks are memoized
- **useTransition**: Real-time updates use transitions to keep UI responsive
- **Debounced Search**: Search input is debounced to reduce filter computations
- **LRU Cache**: Memory-efficient caching for frequently accessed data

### Developer Experience

- **Bundle Analyzer**: Visualize bundle composition with `npm run build:analyze`
- **Performance Monitor**: Dev-only FPS counter and Core Web Vitals display
- **TypeScript**: Full type safety throughout the codebase
- **Path Aliases**: Clean imports with `@/` prefix

## 📦 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── CategoryFilter   # Category selection with optimized toggles
│   ├── IndicatorCard    # Memoized indicator display card
│   ├── LoadingSpinner   # Lightweight CSS-only spinner
│   ├── PerformanceMonitor # Dev-only performance metrics
│   ├── SearchInput      # Optimized search with debouncing
│   └── VirtualList      # Virtualized list for large datasets
├── hooks/               # Custom React hooks
│   ├── useDeferredValue # Deferred value updates
│   ├── useIntersectionObserver # Lazy loading and visibility
│   └── useVirtualList   # Virtual list logic
├── pages/               # Route pages (lazy loaded)
│   ├── Dashboard        # Main dashboard with 10k+ indicators
│   ├── Analytics        # Performance analytics
│   └── Settings         # User preferences
├── types/               # TypeScript type definitions
│   └── indicator        # Indicator data types
├── utils/               # Utility functions
│   ├── dataGenerator    # Mock data generation
│   └── performance      # Performance utilities
├── App.tsx              # Main app with routing
├── App.css              # Global styles and CSS variables
├── index.css            # Reset and base styles
└── main.tsx             # Entry point with performance measurement
```

## 🛠️ Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Production build with bundle analysis
npm run build:analyze

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📊 Performance Metrics

The application is optimized to achieve:

| Metric | Target | Description |
|--------|--------|-------------|
| LCP | < 2.5s | Largest Contentful Paint |
| FID | < 100ms | First Input Delay |
| CLS | < 0.1 | Cumulative Layout Shift |
| Bundle Size | < 100KB | Gzipped initial bundle |
| List Performance | 60 FPS | With 10,000+ items |

## 🔧 Configuration

### Vite Configuration

Key optimizations in `vite.config.ts`:

- **splitVendorChunkPlugin**: Separates vendor code for better caching
- **viteCompression**: Gzip and Brotli compression
- **terserOptions**: Removes console logs in production
- **manualChunks**: Custom chunk splitting for React and Router

### TypeScript Paths

Path aliases configured in `tsconfig.app.json`:

```json
{
  "paths": {
    "@/*": ["./src/*"],
    "@components/*": ["./src/components/*"],
    "@hooks/*": ["./src/hooks/*"],
    "@utils/*": ["./src/utils/*"],
    "@pages/*": ["./src/pages/*"]
  }
}
```

## 🏗️ Architecture Decisions

### Virtual List vs. Pagination

We chose virtualization over pagination because:
- Smoother user experience (no page navigation)
- All data is searchable/filterable in memory
- Better performance with proper implementation

### Custom Hooks vs. Libraries

Custom hooks were chosen for:
- Smaller bundle size (no external dependencies)
- Full control over optimization strategies
- Learning/demonstration purposes

### CSS Modules vs. CSS-in-JS

Plain CSS with BEM-like naming was chosen for:
- Zero runtime cost
- Better caching (CSS in separate files)
- Simpler debugging

## 📈 Future Optimizations

- [ ] Service Worker for offline support
- [ ] Web Workers for data processing
- [ ] IndexedDB for persistent caching
- [ ] Server-Side Rendering (SSR) option
- [ ] Image optimization with lazy loading

## 📄 License

MIT
