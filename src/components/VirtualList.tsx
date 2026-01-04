import { memo, useCallback } from 'react';
import type { CSSProperties } from 'react';
import { useVirtualList } from '@/hooks/useVirtualList';

interface VirtualListProps<T> {
  items: T[];
  itemHeight: number;
  containerHeight: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  overscan?: number;
  className?: string;
}

/**
 * Virtualized list component for rendering large datasets efficiently
 * Only renders visible items plus overscan buffer
 */
function VirtualListInner<T>({
  items,
  itemHeight,
  containerHeight,
  renderItem,
  overscan = 3,
  className = '',
}: VirtualListProps<T>) {
  const { virtualItems, totalHeight, containerRef } = useVirtualList({
    itemCount: items.length,
    itemHeight,
    containerHeight,
    overscan,
  });

  const containerStyle: CSSProperties = {
    height: containerHeight,
    overflow: 'auto',
    position: 'relative',
  };

  const innerStyle: CSSProperties = {
    height: totalHeight,
    position: 'relative',
  };

  const getItemStyle = useCallback(
    (offsetTop: number): CSSProperties => ({
      position: 'absolute',
      top: offsetTop,
      left: 0,
      right: 0,
      height: itemHeight,
    }),
    [itemHeight]
  );

  return (
    <div ref={containerRef} style={containerStyle} className={className}>
      <div style={innerStyle}>
        {virtualItems.map(({ index, offsetTop }) => (
          <div key={items[index] && typeof items[index] === 'object' && 'id' in items[index] 
            ? (items[index] as { id: string }).id 
            : index} 
            style={getItemStyle(offsetTop)}
          >
            {renderItem(items[index], index)}
          </div>
        ))}
      </div>
    </div>
  );
}

// Memoize the entire component to prevent unnecessary re-renders
export const VirtualList = memo(VirtualListInner) as typeof VirtualListInner;
