import { TrendingUp, TrendingDown } from 'lucide-react';
import { marketIndices } from '@/lib/data/market-data';
import { formatCurrency, formatPercentage } from '@/lib/utils';

const marketSummary = {
  sentiment: 'Positive',
  volatility: 'Moderate',
  trend: 'Bullish',
};

const assetClasses = [
  {
    name: 'Equities',
    performance: '+12.5%',
    trend: 'up',
    description: 'Global equities showing strong momentum',
  },
  {
    name: 'Fixed Income',
    performance: '+3.8%',
    trend: 'up',
    description: 'Bond markets stabilizing after rate adjustments',
  },
  {
    name: 'Commodities',
    performance: '+8.2%',
    trend: 'up',
    description: 'Energy and metals driving gains',
  },
  {
    name: 'Currencies',
    performance: '-1.2%',
    trend: 'down',
    description: 'USD strength weighing on emerging markets',
  },
];

const marketNews = [
  {
    id: 1,
    title: 'Central Banks Signal Pause in Rate Hikes',
    time: '2 hours ago',
    impact: 'positive',
  },
  {
    id: 2,
    title: 'Technology Sector Leads Market Rally',
    time: '4 hours ago',
    impact: 'positive',
  },
  {
    id: 3,
    title: 'Emerging Markets See Capital Inflows',
    time: '6 hours ago',
    impact: 'positive',
  },
  {
    id: 4,
    title: 'Oil Prices Stabilize After Volatility',
    time: '8 hours ago',
    impact: 'neutral',
  },
];

export default function MarketsPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Global Markets
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Real-time market data, analysis, and insights across all major
              asset classes
            </p>
          </div>
        </div>
      </div>

      {/* Market Summary */}
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <h2 className="text-lg font-semibold text-slate-900">
            Market Summary
          </h2>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm text-slate-500">Sentiment</p>
              <p className="mt-1 text-xl font-semibold text-green-600">
                {marketSummary.sentiment}
              </p>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm text-slate-500">Volatility</p>
              <p className="mt-1 text-xl font-semibold text-slate-900">
                {marketSummary.volatility}
              </p>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm text-slate-500">Trend</p>
              <p className="mt-1 text-xl font-semibold text-green-600">
                {marketSummary.trend}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Major Indices */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900">Major Indices</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {marketIndices.map((index) => (
            <div
              key={index.ticker}
              className="rounded-lg border border-slate-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {index.name}
                  </p>
                  <p className="text-xs text-slate-400">{index.ticker}</p>
                </div>
                {index.changePercent >= 0 ? (
                  <TrendingUp className="h-5 w-5 text-green-600" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-red-600" />
                )}
              </div>
              <p className="mt-4 text-3xl font-bold text-slate-900">
                {formatCurrency(index.value)}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span
                  className={`text-sm font-semibold ${
                    index.changePercent >= 0
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {formatPercentage(index.changePercent)}
                </span>
                <span
                  className={`text-sm ${
                    index.change >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  ({index.change >= 0 ? '+' : ''}
                  {index.change.toFixed(2)})
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Asset Classes */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">
            Asset Class Performance
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {assetClasses.map((asset) => (
              <div
                key={asset.name}
                className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {asset.name}
                </h3>
                <p
                  className={`mt-2 text-2xl font-bold ${
                    asset.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {asset.performance}
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  {asset.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Market News */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900">Market News</h2>
        <div className="mt-6 space-y-4">
          {marketNews.map((news) => (
            <div
              key={news.id}
              className="flex items-center justify-between rounded-lg border border-slate-200 p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex-1">
                <h3 className="text-base font-medium text-slate-900">
                  {news.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{news.time}</p>
              </div>
              <span
                className={`ml-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                  news.impact === 'positive'
                    ? 'bg-green-50 text-green-700'
                    : news.impact === 'negative'
                    ? 'bg-red-50 text-red-700'
                    : 'bg-slate-50 text-slate-700'
                }`}
              >
                {news.impact}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
