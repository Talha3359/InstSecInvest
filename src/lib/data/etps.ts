export interface ETP {
  id: string;
  slug: string;
  ticker: string;
  name: string;
  description: string;
  category: string;
  nav: number;
  navChange: number;
  volume: number;
  aum: number;
  expenseRatio: number;
  yield: number;
  riskScore: number;
  inceptionDate: string;
  highlights: string[];
  topHoldings: {
    name: string;
    percentage: number;
  }[];
  performance: {
    ytd: number;
    oneMonth: number;
    threeMonths: number;
    sixMonths: number;
    oneYear: number;
    threeYears: number;
    fiveYears: number;
  };
}

export const etps: ETP[] = [
  {
    id: '1',
    slug: 'global-equity-growth',
    ticker: 'GEQG',
    name: 'Global Equity Growth ETP',
    description: 'Provides exposure to high-growth global equities across developed and emerging markets, focusing on innovative companies with strong fundamentals.',
    category: 'Equity',
    nav: 145.32,
    navChange: 2.45,
    volume: 1250000,
    aum: 2400000000,
    expenseRatio: 0.35,
    yield: 1.8,
    riskScore: 7.2,
    inceptionDate: '2020-03-15',
    highlights: [
      'Diversified global exposure across 45+ countries',
      'Focus on innovative growth sectors',
      'Low correlation with traditional indices',
      'Active management by experienced team',
    ],
    topHoldings: [
      { name: 'Technology Innovations Corp', percentage: 8.5 },
      { name: 'Global Healthcare Leaders', percentage: 7.2 },
      { name: 'Emerging Markets Tech', percentage: 6.8 },
      { name: 'Renewable Energy Solutions', percentage: 5.9 },
      { name: 'Financial Services Group', percentage: 5.3 },
    ],
    performance: {
      ytd: 12.5,
      oneMonth: 3.2,
      threeMonths: 8.7,
      sixMonths: 15.3,
      oneYear: 24.8,
      threeYears: 45.2,
      fiveYears: 78.5,
    },
  },
  {
    id: '2',
    slug: 'fixed-income-plus',
    ticker: 'FIXP',
    name: 'Fixed Income Plus ETP',
    description: 'A balanced fixed income strategy combining investment-grade bonds, high-yield opportunities, and alternative credit instruments.',
    category: 'Fixed Income',
    nav: 52.18,
    navChange: 0.32,
    volume: 850000,
    aum: 1800000000,
    expenseRatio: 0.28,
    yield: 4.5,
    riskScore: 4.1,
    inceptionDate: '2019-06-01',
    highlights: [
      'Diversified bond portfolio',
      'Competitive yield in low-rate environment',
      'Strong credit quality',
      'Monthly distributions',
    ],
    topHoldings: [
      { name: 'US Treasury Bonds', percentage: 25.0 },
      { name: 'Investment Grade Corporate', percentage: 20.5 },
      { name: 'High Yield Bonds', percentage: 15.3 },
      { name: 'Emerging Market Debt', percentage: 12.7 },
      { name: 'Municipal Bonds', percentage: 10.2 },
    ],
    performance: {
      ytd: 4.2,
      oneMonth: 0.8,
      threeMonths: 2.1,
      sixMonths: 4.8,
      oneYear: 7.5,
      threeYears: 12.3,
      fiveYears: 18.9,
    },
  },
  {
    id: '3',
    slug: 'emerging-markets-opportunities',
    ticker: 'EMOP',
    name: 'Emerging Markets Opportunities ETP',
    description: 'Captures growth potential in emerging economies with a focus on Asia, Latin America, and select African markets.',
    category: 'Equity',
    nav: 78.95,
    navChange: 3.15,
    volume: 950000,
    aum: 1200000000,
    expenseRatio: 0.45,
    yield: 2.3,
    riskScore: 8.5,
    inceptionDate: '2021-01-10',
    highlights: [
      'High-growth emerging markets exposure',
      'Strategic sector allocation',
      'Currency diversification',
      'Experienced regional analysts',
    ],
    topHoldings: [
      { name: 'Asian Technology Leaders', percentage: 12.3 },
      { name: 'Latin American Consumer', percentage: 9.8 },
      { name: 'India Infrastructure', percentage: 8.5 },
      { name: 'China Innovation Fund', percentage: 7.9 },
      { name: 'African Growth Companies', percentage: 6.2 },
    ],
    performance: {
      ytd: 18.7,
      oneMonth: 4.5,
      threeMonths: 12.3,
      sixMonths: 22.1,
      oneYear: 35.6,
      threeYears: 52.8,
      fiveYears: 0,
    },
  },
  {
    id: '4',
    slug: 'sustainable-infrastructure',
    ticker: 'SINF',
    name: 'Sustainable Infrastructure ETP',
    description: 'Invests in companies driving the transition to sustainable infrastructure, including renewable energy, clean water, and smart cities.',
    category: 'Thematic',
    nav: 95.67,
    navChange: 1.85,
    volume: 720000,
    aum: 980000000,
    expenseRatio: 0.40,
    yield: 1.5,
    riskScore: 6.8,
    inceptionDate: '2020-09-20',
    highlights: [
      'ESG-focused investment strategy',
      'Global infrastructure exposure',
      'Strong tailwinds from policy support',
      'Diversified across subsectors',
    ],
    topHoldings: [
      { name: 'Solar Energy Systems', percentage: 11.2 },
      { name: 'Wind Power Infrastructure', percentage: 10.5 },
      { name: 'Water Treatment Solutions', percentage: 9.3 },
      { name: 'Electric Vehicle Charging', percentage: 8.7 },
      { name: 'Smart Grid Technology', percentage: 7.8 },
    ],
    performance: {
      ytd: 14.2,
      oneMonth: 2.8,
      threeMonths: 9.5,
      sixMonths: 16.7,
      oneYear: 28.3,
      threeYears: 42.5,
      fiveYears: 0,
    },
  },
  {
    id: '5',
    slug: 'commodity-diversified',
    ticker: 'COMD',
    name: 'Commodity Diversified ETP',
    description: 'Provides broad exposure to global commodities including energy, metals, and agriculture through futures and physical holdings.',
    category: 'Commodities',
    nav: 112.45,
    navChange: -0.75,
    volume: 680000,
    aum: 1500000000,
    expenseRatio: 0.50,
    yield: 0.8,
    riskScore: 7.8,
    inceptionDate: '2018-11-05',
    highlights: [
      'Inflation hedge',
      'Diversified commodity basket',
      'Low correlation to equities',
      'Strategic rebalancing',
    ],
    topHoldings: [
      { name: 'Crude Oil Futures', percentage: 18.5 },
      { name: 'Gold Bullion', percentage: 15.2 },
      { name: 'Natural Gas', percentage: 12.8 },
      { name: 'Copper', percentage: 11.3 },
      { name: 'Agricultural Commodities', percentage: 10.5 },
    ],
    performance: {
      ytd: 8.9,
      oneMonth: -1.2,
      threeMonths: 5.3,
      sixMonths: 11.8,
      oneYear: 19.5,
      threeYears: 32.7,
      fiveYears: 48.2,
    },
  },
  {
    id: '6',
    slug: 'technology-innovators',
    ticker: 'TECI',
    name: 'Technology Innovators ETP',
    description: 'Focuses on disruptive technology companies across cloud computing, AI, cybersecurity, and digital transformation sectors.',
    category: 'Technology',
    nav: 187.23,
    navChange: 4.12,
    volume: 1580000,
    aum: 3200000000,
    expenseRatio: 0.38,
    yield: 0.9,
    riskScore: 8.2,
    inceptionDate: '2019-04-12',
    highlights: [
      'Pure-play technology exposure',
      'Focus on innovation leaders',
      'Global tech ecosystem coverage',
      'Growth-oriented portfolio',
    ],
    topHoldings: [
      { name: 'Cloud Infrastructure Leaders', percentage: 14.5 },
      { name: 'AI & Machine Learning', percentage: 13.2 },
      { name: 'Cybersecurity Platforms', percentage: 11.8 },
      { name: 'Semiconductor Innovation', percentage: 10.5 },
      { name: 'Digital Payment Systems', percentage: 9.3 },
    ],
    performance: {
      ytd: 22.3,
      oneMonth: 5.7,
      threeMonths: 15.2,
      sixMonths: 28.9,
      oneYear: 42.5,
      threeYears: 68.3,
      fiveYears: 125.7,
    },
  },
];

export function getETPBySlug(slug: string): ETP | undefined {
  return etps.find((etp) => etp.slug === slug);
}

export function getETPsByCategory(category: string): ETP[] {
  return etps.filter((etp) => etp.category === category);
}

export const etpCategories = [
  'All',
  'Equity',
  'Fixed Income',
  'Commodities',
  'Technology',
  'Thematic',
];
