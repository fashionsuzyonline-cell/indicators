import { useState, useMemo, useCallback, useEffect, useTransition } from 'react';
import { VirtualList } from '@/components/VirtualList';
import { IndicatorCard } from '@/components/IndicatorCard';
import { SearchInput } from '@/components/SearchInput';
import { CategoryFilter } from '@/components/CategoryFilter';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { useDebouncedSearch } from '@/hooks/useDeferredValue';
import { generateIndicatorsBatched, simulateIndicatorUpdate } from '@/utils/dataGenerator';
import type { Indicator, IndicatorCategory } from '@/types/indicator';
import './Dashboard.css';

const INDICATOR_COUNT = 10000;
const ITEM_HEIGHT = 120;
const CONTAINER_HEIGHT = 600;
const UPDATE_INTERVAL = 2000;

/**
 * Main dashboard page with optimized rendering
 * - Virtual list for 10,000+ indicators
 * - Debounced search
 * - Memoized filtering
 * - useTransition for smooth updates
 */
export function Dashboard() {
  const [indicators, setIndicators] = useState<Indicator[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [selectedCategories, setSelectedCategories] = useState<IndicatorCategory[]>([
    'market', 'economic', 'sentiment', 'technical', 'fundamental'
  ]);
  const [isPending, startTransition] = useTransition();
  
  const { value: searchValue, debouncedValue: debouncedSearch, setValue: setSearchValue, clear: clearSearch } = 
    useDebouncedSearch('', 200);

  // Load indicators with batched generation
  useEffect(() => {
    let mounted = true;
    
    async function loadIndicators() {
      const data = await generateIndicatorsBatched(
        INDICATOR_COUNT,
        1000,
        (progress) => {
          if (mounted) setLoadProgress(progress);
        }
      );
      
      if (mounted) {
        setIndicators(data);
        setIsLoading(false);
      }
    }
    
    loadIndicators();
    
    return () => {
      mounted = false;
    };
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    if (isLoading || indicators.length === 0) return;
    
    const interval = setInterval(() => {
      startTransition(() => {
        setIndicators((prev) => {
          // Update random 1% of indicators
          const updateCount = Math.ceil(prev.length * 0.01);
          const updated = [...prev];
          
          for (let i = 0; i < updateCount; i++) {
            const randomIndex = Math.floor(Math.random() * prev.length);
            updated[randomIndex] = simulateIndicatorUpdate(updated[randomIndex]);
          }
          
          return updated;
        });
      });
    }, UPDATE_INTERVAL);
    
    return () => clearInterval(interval);
  }, [isLoading, indicators.length]);

  // Memoized filtered indicators
  const filteredIndicators = useMemo(() => {
    let result = indicators;
    
    // Filter by category
    if (selectedCategories.length > 0 && selectedCategories.length < 5) {
      result = result.filter((ind) => selectedCategories.includes(ind.category));
    }
    
    // Filter by search
    if (debouncedSearch) {
      const searchLower = debouncedSearch.toLowerCase();
      result = result.filter((ind) => 
        ind.name.toLowerCase().includes(searchLower) ||
        ind.category.toLowerCase().includes(searchLower)
      );
    }
    
    return result;
  }, [indicators, selectedCategories, debouncedSearch]);

  // Memoized render function for virtual list
  const renderIndicator = useCallback((indicator: Indicator) => (
    <IndicatorCard indicator={indicator} />
  ), []);

  // Stats calculations
  const stats = useMemo(() => {
    if (filteredIndicators.length === 0) return null;
    
    const up = filteredIndicators.filter((i) => i.trend === 'up').length;
    const down = filteredIndicators.filter((i) => i.trend === 'down').length;
    
    return {
      total: filteredIndicators.length,
      up,
      down,
      stable: filteredIndicators.length - up - down,
    };
  }, [filteredIndicators]);

  if (isLoading) {
    return (
      <div className="dashboard-loading">
        <LoadingSpinner size="lg" label={`Loading indicators... ${Math.round(loadProgress * 100)}%`} />
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${loadProgress * 100}%` }} />
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Indicators Dashboard</h1>
        <p className="dashboard-subtitle">
          Real-time performance-optimized dashboard with {INDICATOR_COUNT.toLocaleString()} indicators
        </p>
      </header>

      <div className="dashboard-controls">
        <SearchInput
          value={searchValue}
          onChange={setSearchValue}
          onClear={clearSearch}
          placeholder="Search by name or category..."
        />
        <CategoryFilter
          selectedCategories={selectedCategories}
          onChange={setSelectedCategories}
        />
      </div>

      {stats && (
        <div className="dashboard-stats">
          <div className="stat-item">
            <span className="stat-value">{stats.total.toLocaleString()}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-item stat-up">
            <span className="stat-value">{stats.up.toLocaleString()}</span>
            <span className="stat-label">Trending Up</span>
          </div>
          <div className="stat-item stat-down">
            <span className="stat-value">{stats.down.toLocaleString()}</span>
            <span className="stat-label">Trending Down</span>
          </div>
          <div className="stat-item stat-stable">
            <span className="stat-value">{stats.stable.toLocaleString()}</span>
            <span className="stat-label">Stable</span>
          </div>
          {isPending && <span className="updating-badge">Updating...</span>}
        </div>
      )}

      <div className="dashboard-content">
        {filteredIndicators.length === 0 ? (
          <div className="no-results">
            <p>No indicators match your filters.</p>
            <button onClick={() => { clearSearch(); setSelectedCategories(['market', 'economic', 'sentiment', 'technical', 'fundamental']); }}>
              Reset filters
            </button>
          </div>
        ) : (
          <VirtualList
            items={filteredIndicators}
            itemHeight={ITEM_HEIGHT}
            containerHeight={CONTAINER_HEIGHT}
            renderItem={renderIndicator}
            overscan={5}
            className="indicator-list"
          />
        )}
      </div>
    </div>
  );
}

export default Dashboard;
