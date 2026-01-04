import type { Indicator, IndicatorCategory } from '@/types/indicator';

const categories: IndicatorCategory[] = ['market', 'economic', 'sentiment', 'technical', 'fundamental'];

const indicatorNames: Record<IndicatorCategory, string[]> = {
  market: ['S&P 500', 'NASDAQ', 'DOW Jones', 'Russell 2000', 'VIX', 'NYSE Composite'],
  economic: ['GDP Growth', 'Inflation Rate', 'Unemployment', 'Interest Rate', 'Trade Balance', 'Consumer Confidence'],
  sentiment: ['Fear & Greed Index', 'Put/Call Ratio', 'Bull/Bear Ratio', 'Investor Sentiment', 'Social Sentiment'],
  technical: ['RSI', 'MACD', 'Moving Average', 'Bollinger Bands', 'Fibonacci Levels', 'ADX'],
  fundamental: ['P/E Ratio', 'EPS Growth', 'Debt to Equity', 'ROE', 'Book Value', 'Dividend Yield'],
};

// Generate a unique ID efficiently
function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

// Generate random indicator data
function generateIndicator(category: IndicatorCategory, name: string): Indicator {
  const value = Math.random() * 1000;
  const change = (Math.random() - 0.5) * 100;
  const changePercent = (change / value) * 100;
  
  return {
    id: generateId(),
    name,
    value: Math.round(value * 100) / 100,
    change: Math.round(change * 100) / 100,
    changePercent: Math.round(changePercent * 100) / 100,
    category,
    timestamp: Date.now() - Math.random() * 86400000, // Random time within last 24h
    trend: change > 1 ? 'up' : change < -1 ? 'down' : 'stable',
  };
}

// Generate large dataset efficiently using generators for memory efficiency
export function* generateIndicatorsGenerator(count: number): Generator<Indicator> {
  let generated = 0;
  
  while (generated < count) {
    for (const category of categories) {
      for (const name of indicatorNames[category]) {
        if (generated >= count) return;
        yield generateIndicator(category, name);
        generated++;
      }
    }
  }
}

// Generate indicators in batches for large datasets (memory efficient)
export async function generateIndicatorsBatched(
  count: number,
  batchSize: number = 1000,
  onProgress?: (progress: number) => void
): Promise<Indicator[]> {
  const indicators: Indicator[] = [];
  const generator = generateIndicatorsGenerator(count);
  
  let processed = 0;
  
  while (processed < count) {
    // Process in batches to avoid blocking the main thread
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        for (let i = 0; i < batchSize && processed < count; i++) {
          const result = generator.next();
          if (result.done) break;
          indicators.push(result.value);
          processed++;
        }
        
        onProgress?.(processed / count);
        resolve();
      });
    });
  }
  
  return indicators;
}

// Synchronous generation for smaller datasets
export function generateIndicators(count: number): Indicator[] {
  return Array.from(generateIndicatorsGenerator(count));
}

// Simulate real-time updates with minimal allocations
export function simulateIndicatorUpdate(indicator: Indicator): Indicator {
  const changeMultiplier = (Math.random() - 0.5) * 0.1;
  const newChange = indicator.change + indicator.value * changeMultiplier;
  
  return {
    ...indicator,
    change: Math.round(newChange * 100) / 100,
    changePercent: Math.round((newChange / indicator.value) * 100 * 100) / 100,
    timestamp: Date.now(),
    trend: newChange > 1 ? 'up' : newChange < -1 ? 'down' : 'stable',
  };
}
