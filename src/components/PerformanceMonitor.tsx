import { memo, useEffect, useState } from 'react';
import { measureWebVitals, type PerformanceMetric } from '@/utils/performance';
import './PerformanceMonitor.css';

const IS_DEV = import.meta.env.DEV;

/**
 * Development-only performance monitor component
 * Shows Core Web Vitals and custom metrics
 */
function PerformanceMonitorInner() {
  const [metrics, setMetrics] = useState<PerformanceMetric[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [fps, setFps] = useState(0);

  useEffect(() => {
    if (!IS_DEV) return;
    
    measureWebVitals((metric) => {
      setMetrics((prev) => {
        const existing = prev.findIndex((m) => m.name === metric.name);
        if (existing >= 0) {
          const updated = [...prev];
          updated[existing] = metric;
          return updated;
        }
        return [...prev, metric];
      });
    });
  }, []);

  // FPS counter
  useEffect(() => {
    if (!IS_DEV) return;
    
    let frameCount = 0;
    let lastTime = performance.now();
    let animationId: number;

    const countFrames = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        setFps(frameCount);
        frameCount = 0;
        lastTime = currentTime;
      }
      
      animationId = requestAnimationFrame(countFrames);
    };

    animationId = requestAnimationFrame(countFrames);
    return () => cancelAnimationFrame(animationId);
  }, []);

  // Only show in development
  if (!IS_DEV) {
    return null;
  }

  const getRatingColor = (rating: PerformanceMetric['rating']) => {
    switch (rating) {
      case 'good':
        return '#22c55e';
      case 'needs-improvement':
        return '#f59e0b';
      case 'poor':
        return '#ef4444';
    }
  };

  return (
    <div className={`perf-monitor ${isExpanded ? 'expanded' : ''}`}>
      <button
        className="perf-toggle"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-label="Toggle performance monitor"
      >
        <span className="fps-badge" style={{ color: fps >= 55 ? '#22c55e' : fps >= 30 ? '#f59e0b' : '#ef4444' }}>
          {fps} FPS
        </span>
      </button>
      
      {isExpanded && (
        <div className="perf-details">
          <h4>Core Web Vitals</h4>
          {metrics.length === 0 ? (
            <p className="perf-no-data">Collecting metrics...</p>
          ) : (
            <ul className="perf-metrics">
              {metrics.map((metric) => (
                <li key={metric.name} className="perf-metric">
                  <span className="metric-name">{metric.name}</span>
                  <span 
                    className="metric-value"
                    style={{ color: getRatingColor(metric.rating) }}
                  >
                    {metric.name === 'CLS' 
                      ? metric.value.toFixed(3)
                      : `${metric.value.toFixed(0)}ms`
                    }
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export const PerformanceMonitor = memo(PerformanceMonitorInner);
