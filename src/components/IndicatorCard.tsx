import { memo } from 'react';
import type { Indicator } from '@/types/indicator';
import './IndicatorCard.css';

interface IndicatorCardProps {
  indicator: Indicator;
  onClick?: (indicator: Indicator) => void;
}

/**
 * Memoized indicator card component
 * Only re-renders when indicator data actually changes
 */
function IndicatorCardInner({ indicator, onClick }: IndicatorCardProps) {
  const trendClass = indicator.trend === 'up' ? 'trend-up' : 
                     indicator.trend === 'down' ? 'trend-down' : 'trend-stable';
  
  const handleClick = () => {
    onClick?.(indicator);
  };

  return (
    <div 
      className={`indicator-card ${trendClass}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      <div className="indicator-header">
        <span className="indicator-name">{indicator.name}</span>
        <span className="indicator-category">{indicator.category}</span>
      </div>
      <div className="indicator-value">
        {indicator.value.toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </div>
      <div className="indicator-change">
        <span className={`change-value ${trendClass}`}>
          {indicator.change >= 0 ? '+' : ''}{indicator.change.toFixed(2)}
        </span>
        <span className={`change-percent ${trendClass}`}>
          ({indicator.changePercent >= 0 ? '+' : ''}{indicator.changePercent.toFixed(2)}%)
        </span>
      </div>
      <div className="indicator-timestamp">
        {new Date(indicator.timestamp).toLocaleTimeString()}
      </div>
    </div>
  );
}

// Custom comparison function for memoization
// Only re-render if indicator data actually changed
function arePropsEqual(
  prevProps: IndicatorCardProps,
  nextProps: IndicatorCardProps
): boolean {
  return (
    prevProps.indicator.id === nextProps.indicator.id &&
    prevProps.indicator.value === nextProps.indicator.value &&
    prevProps.indicator.change === nextProps.indicator.change &&
    prevProps.indicator.timestamp === nextProps.indicator.timestamp
  );
}

export const IndicatorCard = memo(IndicatorCardInner, arePropsEqual);
