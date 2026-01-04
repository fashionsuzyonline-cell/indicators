import { memo, useCallback } from 'react';
import type { IndicatorCategory } from '@/types/indicator';
import './CategoryFilter.css';

interface CategoryFilterProps {
  selectedCategories: IndicatorCategory[];
  onChange: (categories: IndicatorCategory[]) => void;
}

const ALL_CATEGORIES: IndicatorCategory[] = [
  'market',
  'economic',
  'sentiment',
  'technical',
  'fundamental',
];

const CATEGORY_LABELS: Record<IndicatorCategory, string> = {
  market: 'Market',
  economic: 'Economic',
  sentiment: 'Sentiment',
  technical: 'Technical',
  fundamental: 'Fundamental',
};

/**
 * Category filter component with optimized toggle handling
 */
function CategoryFilterInner({ selectedCategories, onChange }: CategoryFilterProps) {
  const toggleCategory = useCallback(
    (category: IndicatorCategory) => {
      if (selectedCategories.includes(category)) {
        onChange(selectedCategories.filter((c) => c !== category));
      } else {
        onChange([...selectedCategories, category]);
      }
    },
    [selectedCategories, onChange]
  );

  const selectAll = useCallback(() => {
    onChange([...ALL_CATEGORIES]);
  }, [onChange]);

  const clearAll = useCallback(() => {
    onChange([]);
  }, [onChange]);

  const allSelected = selectedCategories.length === ALL_CATEGORIES.length;

  return (
    <div className="category-filter">
      <div className="category-filter-header">
        <span className="category-filter-label">Categories</span>
        <div className="category-filter-actions">
          <button
            type="button"
            className="category-action-btn"
            onClick={selectAll}
            disabled={allSelected}
          >
            All
          </button>
          <button
            type="button"
            className="category-action-btn"
            onClick={clearAll}
            disabled={selectedCategories.length === 0}
          >
            Clear
          </button>
        </div>
      </div>
      <div className="category-buttons">
        {ALL_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`category-btn ${selectedCategories.includes(category) ? 'active' : ''}`}
            onClick={() => toggleCategory(category)}
            aria-pressed={selectedCategories.includes(category)}
          >
            {CATEGORY_LABELS[category]}
          </button>
        ))}
      </div>
    </div>
  );
}

export const CategoryFilter = memo(CategoryFilterInner);
