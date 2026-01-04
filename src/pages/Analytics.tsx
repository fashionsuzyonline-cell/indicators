import { memo, useMemo, useState, useEffect } from 'react';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import './Analytics.css';

interface ChartData {
  label: string;
  value: number;
  color: string;
}

/**
 * Analytics page - lazily loaded
 * Demonstrates code splitting for non-critical routes
 */
function AnalyticsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<ChartData[]>([]);

  // Simulate async data loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setData([
        { label: 'Market', value: 35, color: '#6366f1' },
        { label: 'Economic', value: 25, color: '#22c55e' },
        { label: 'Technical', value: 20, color: '#f59e0b' },
        { label: 'Sentiment', value: 12, color: '#ec4899' },
        { label: 'Fundamental', value: 8, color: '#14b8a6' },
      ]);
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const maxValue = useMemo(() => Math.max(...data.map((d) => d.value)), [data]);

  if (isLoading) {
    return (
      <div className="analytics-loading">
        <LoadingSpinner size="lg" label="Loading analytics..." />
      </div>
    );
  }

  return (
    <div className="analytics">
      <header className="analytics-header">
        <h1>Analytics</h1>
        <p>Performance metrics and indicator distribution</p>
      </header>

      <div className="analytics-grid">
        <section className="analytics-card">
          <h2>Indicator Distribution</h2>
          <div className="bar-chart">
            {data.map((item) => (
              <div key={item.label} className="bar-item">
                <span className="bar-label">{item.label}</span>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{
                      width: `${(item.value / maxValue) * 100}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
                <span className="bar-value">{item.value}%</span>
              </div>
            ))}
          </div>
        </section>

        <section className="analytics-card">
          <h2>Performance Summary</h2>
          <div className="metrics-grid">
            <MetricCard title="Avg Load Time" value="1.2s" trend="down" />
            <MetricCard title="Bundle Size" value="85KB" trend="down" />
            <MetricCard title="FPS" value="60" trend="stable" />
            <MetricCard title="Memory" value="42MB" trend="stable" />
          </div>
        </section>

        <section className="analytics-card full-width">
          <h2>Optimization Tips</h2>
          <ul className="tips-list">
            <li>
              <strong>Code Splitting:</strong> Routes are lazily loaded to reduce initial bundle size
            </li>
            <li>
              <strong>Virtualization:</strong> Only visible items are rendered in large lists
            </li>
            <li>
              <strong>Memoization:</strong> Components use React.memo and useMemo to prevent unnecessary re-renders
            </li>
            <li>
              <strong>Debounced Search:</strong> Search input is debounced to reduce filter computations
            </li>
            <li>
              <strong>useTransition:</strong> Real-time updates use transitions to keep UI responsive
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

interface MetricCardProps {
  title: string;
  value: string;
  trend: 'up' | 'down' | 'stable';
}

const MetricCard = memo(function MetricCard({ title, value, trend }: MetricCardProps) {
  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';
  const trendClass = trend === 'down' ? 'good' : trend === 'up' ? 'bad' : 'neutral';

  return (
    <div className="metric-card">
      <span className="metric-title">{title}</span>
      <div className="metric-content">
        <span className="metric-value">{value}</span>
        <span className={`metric-trend ${trendClass}`}>{trendIcon}</span>
      </div>
    </div>
  );
});

export default AnalyticsPage;
