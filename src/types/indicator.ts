export interface Indicator {
  id: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
  category: IndicatorCategory;
  timestamp: number;
  trend: 'up' | 'down' | 'stable';
}

export type IndicatorCategory = 
  | 'market' 
  | 'economic' 
  | 'sentiment' 
  | 'technical' 
  | 'fundamental';

export interface IndicatorFilter {
  categories: IndicatorCategory[];
  searchQuery: string;
  sortBy: 'name' | 'value' | 'change' | 'timestamp';
  sortOrder: 'asc' | 'desc';
}
