import { memo } from 'react';
import './LoadingSpinner.css';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

/**
 * Lightweight loading spinner using CSS animations
 * No external dependencies for minimal bundle impact
 */
function LoadingSpinnerInner({ size = 'md', label }: LoadingSpinnerProps) {
  const sizeClass = `spinner-${size}`;

  return (
    <div className="loading-spinner-container" role="status" aria-live="polite">
      <div className={`loading-spinner ${sizeClass}`}>
        <div className="spinner-ring" />
      </div>
      {label && <span className="spinner-label">{label}</span>}
      <span className="sr-only">{label || 'Loading...'}</span>
    </div>
  );
}

export const LoadingSpinner = memo(LoadingSpinnerInner);
