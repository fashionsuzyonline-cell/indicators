import { useEffect, useRef, useState } from 'react';

interface UseIntersectionObserverOptions {
  threshold?: number | number[];
  root?: Element | null;
  rootMargin?: string;
  freezeOnceVisible?: boolean;
}

/**
 * Hook for lazy loading and visibility detection
 * Optimized for performance with cleanup handling
 */
export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
): {
  ref: React.RefObject<HTMLDivElement | null>;
  isIntersecting: boolean;
  entry: IntersectionObserverEntry | null;
} {
  const {
    threshold = 0,
    root = null,
    rootMargin = '0px',
    freezeOnceVisible = false,
  } = options;
  
  const ref = useRef<HTMLDivElement>(null);
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  
  const frozen = entry?.isIntersecting && freezeOnceVisible;
  
  useEffect(() => {
    const node = ref.current;
    if (!node || frozen) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        setEntry(entry);
      },
      { threshold, root, rootMargin }
    );
    
    observer.observe(node);
    
    return () => {
      observer.disconnect();
    };
  }, [threshold, root, rootMargin, frozen]);
  
  return {
    ref,
    isIntersecting: entry?.isIntersecting ?? false,
    entry,
  };
}

/**
 * Hook for lazy loading images
 */
export function useLazyImage(src: string, placeholder?: string): {
  imageSrc: string;
  isLoaded: boolean;
  ref: React.RefObject<HTMLDivElement | null>;
} {
  const [isLoaded, setIsLoaded] = useState(false);
  const [imageSrc, setImageSrc] = useState(placeholder || '');
  const { ref, isIntersecting } = useIntersectionObserver({
    freezeOnceVisible: true,
    rootMargin: '100px',
  });
  
  useEffect(() => {
    if (isIntersecting && !isLoaded) {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        setImageSrc(src);
        setIsLoaded(true);
      };
    }
  }, [isIntersecting, src, isLoaded]);
  
  return { imageSrc, isLoaded, ref };
}

/**
 * Hook for infinite scrolling
 * Uses direct IntersectionObserver subscription pattern for cleaner state management
 */
export function useInfiniteScroll(
  onLoadMore: () => void,
  options: { threshold?: number; rootMargin?: string } = {}
): {
  sentinelRef: React.RefObject<HTMLDivElement | null>;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
} {
  const [isLoading, setIsLoading] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  
  // Store refs for the callback
  const onLoadMoreRef = useRef(onLoadMore);
  const isLoadingRef = useRef(isLoading);
  
  // Keep refs in sync using effect
  useEffect(() => {
    onLoadMoreRef.current = onLoadMore;
  }, [onLoadMore]);
  
  useEffect(() => {
    isLoadingRef.current = isLoading;
  }, [isLoading]);
  
  // Set up intersection observer with callback pattern
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !isLoadingRef.current) {
          setIsLoading(true);
          onLoadMoreRef.current();
        }
      },
      {
        threshold: options.threshold || 0,
        rootMargin: options.rootMargin || '100px',
      }
    );
    
    observer.observe(sentinel);
    
    return () => {
      observer.disconnect();
    };
  }, [options.threshold, options.rootMargin]);
  
  return { sentinelRef, isLoading, setIsLoading };
}
