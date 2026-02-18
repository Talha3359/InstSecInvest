export interface MarketIndex {
  name: string;
  ticker: string;
  value: number;
  change: number;
  changePercent: number;
}

export const marketIndices: MarketIndex[] = [
  { name: 'S&P 500', ticker: 'SPX', value: 4783.23, change: 45.67, changePercent: 0.96 },
  { name: 'Dow Jones', ticker: 'DJI', value: 37891.45, change: 234.12, changePercent: 0.62 },
  { name: 'Nasdaq', ticker: 'IXIC', value: 15234.78, change: 123.45, changePercent: 0.82 },
  { name: 'FTSE 100', ticker: 'FTSE', value: 7652.34, change: -12.45, changePercent: -0.16 },
  { name: 'DAX', ticker: 'GDAXI', value: 16789.12, change: 89.34, changePercent: 0.53 },
  { name: 'Nikkei 225', ticker: 'N225', value: 33567.89, change: 156.78, changePercent: 0.47 },
];

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: number;
  imageUrl: string;
}

export const insights: InsightArticle[] = [
  {
    id: '1',
    slug: 'emerging-markets-2026-outlook',
    title: 'Emerging Markets 2026 Outlook: Opportunities in Volatility',
    excerpt: 'Our analysis reveals compelling investment opportunities across emerging markets as global capital flows shift in response to policy changes.',
    category: 'Market Analysis',
    author: 'Sarah Chen',
    date: '2026-02-15',
    readTime: 8,
    imageUrl: '/images/insights/emerging-markets.jpg',
  },
  {
    id: '2',
    slug: 'sustainable-infrastructure-investment-thesis',
    title: 'The Sustainable Infrastructure Investment Thesis',
    excerpt: 'Why institutional investors are increasing allocations to green infrastructure and what it means for portfolio construction.',
    category: 'ESG',
    author: 'Michael Roberts',
    date: '2026-02-10',
    readTime: 6,
    imageUrl: '/images/insights/infrastructure.jpg',
  },
  {
    id: '3',
    slug: 'fixed-income-strategies-rising-rates',
    title: 'Fixed Income Strategies in a Rising Rate Environment',
    excerpt: 'Navigating bond markets with tactical duration management and credit selection in the current rate cycle.',
    category: 'Fixed Income',
    author: 'Jennifer Wang',
    date: '2026-02-05',
    readTime: 7,
    imageUrl: '/images/insights/fixed-income.jpg',
  },
  {
    id: '4',
    slug: 'ai-revolution-equity-markets',
    title: 'The AI Revolution: Implications for Equity Markets',
    excerpt: 'How artificial intelligence is reshaping industries and creating new investment opportunities across the technology sector.',
    category: 'Technology',
    author: 'David Park',
    date: '2026-01-28',
    readTime: 10,
    imageUrl: '/images/insights/ai-tech.jpg',
  },
  {
    id: '5',
    slug: 'commodity-supercycle-ahead',
    title: 'Is a New Commodity Supercycle Ahead?',
    excerpt: 'Examining supply-demand dynamics, green transition metals, and strategic positioning in commodity markets.',
    category: 'Commodities',
    author: 'Richard Thompson',
    date: '2026-01-20',
    readTime: 9,
    imageUrl: '/images/insights/commodities.jpg',
  },
];

export interface ResearchReport {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  pages: number;
  downloadUrl: string;
}

export const researchReports: ResearchReport[] = [
  {
    id: '1',
    slug: 'global-investment-outlook-2026',
    title: 'Global Investment Outlook 2026',
    description: 'Comprehensive analysis of macroeconomic trends, asset class perspectives, and strategic recommendations for institutional investors.',
    category: 'Annual Outlook',
    date: '2026-01-15',
    pages: 48,
    downloadUrl: '#',
  },
  {
    id: '2',
    slug: 'etp-industry-report-q1-2026',
    title: 'ETP Industry Report Q1 2026',
    description: 'Quarterly review of global ETP flows, product launches, and structural trends shaping the exchange-traded products landscape.',
    category: 'Industry Report',
    date: '2026-02-01',
    pages: 32,
    downloadUrl: '#',
  },
  {
    id: '3',
    slug: 'climate-transition-investment-guide',
    title: 'Climate Transition Investment Guide',
    description: 'Framework for integrating climate considerations into investment processes with practical portfolio implementation strategies.',
    category: 'ESG Research',
    date: '2026-01-25',
    pages: 56,
    downloadUrl: '#',
  },
];
