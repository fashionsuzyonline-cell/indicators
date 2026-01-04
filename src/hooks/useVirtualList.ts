import { useState, useCallback, useMemo, useRef, useEffect } from 'react';

interface VirtualListConfig {
  itemCount: number;
  itemHeight: number;
  containerHeight: number;
  overscan?: number;
}

interface VirtualListResult {
  virtualItems: Array<{ index: number; offsetTop: number }>;
  totalHeight: number;
  startIndex: number;
  endIndex: number;
  scrollToIndex: (index: number) => void;
  onScroll: (scrollTop: number) => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Custom hook for virtualizing large lists
 * Optimized for performance with minimal re-renders
 */
export function useVirtualList({
  itemCount,
  itemHeight,
  containerHeight,
  overscan = 3,
}: VirtualListConfig): VirtualListResult {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Calculate visible range with memoization
  const { startIndex, endIndex, virtualItems } = useMemo(() => {
    const start = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
    const visibleCount = Math.ceil(containerHeight / itemHeight);
    const end = Math.min(itemCount - 1, start + visibleCount + overscan * 2);
    
    const items: Array<{ index: number; offsetTop: number }> = [];
    for (let i = start; i <= end; i++) {
      items.push({
        index: i,
        offsetTop: i * itemHeight,
      });
    }
    
    return {
      startIndex: start,
      endIndex: end,
      virtualItems: items,
    };
  }, [scrollTop, itemHeight, containerHeight, itemCount, overscan]);
  
  // Total scrollable height
  const totalHeight = useMemo(() => itemCount * itemHeight, [itemCount, itemHeight]);
  
  // Optimized scroll handler
  const onScroll = useCallback((newScrollTop: number) => {
    setScrollTop(newScrollTop);
  }, []);
  
  // Scroll to specific index
  const scrollToIndex = useCallback(
    (index: number) => {
      const targetScrollTop = index * itemHeight;
      if (containerRef.current) {
        containerRef.current.scrollTop = targetScrollTop;
      }
      setScrollTop(targetScrollTop);
    },
    [itemHeight]
  );
  
  // Sync scroll position from container
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    
    const handleScroll = () => {
      setScrollTop(container.scrollTop);
    };
    
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);
  
  return {
    virtualItems,
    totalHeight,
    startIndex,
    endIndex,
    scrollToIndex,
    onScroll,
    containerRef,
  };
}
