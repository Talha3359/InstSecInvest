'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  TrendingUp,
  Bookmark,
  User,
  LogOut,
  BarChart3,
  DollarSign,
  TrendingDown,
  ArrowRight,
} from 'lucide-react';
import { formatCurrency, formatPercentage } from '@/lib/utils';
import { etps } from '@/lib/data/etps';

const portfolioStats = {
  totalValue: 1245678.45,
  dayChange: 12456.23,
  dayChangePercent: 1.01,
  ytdReturn: 15.67,
  allocation: {
    equities: 45,
    bonds: 30,
    alternatives: 15,
    cash: 10,
  },
};

const savedProducts = etps.slice(0, 3);

const recentActivity = [
  {
    id: 1,
    action: 'Saved',
    product: 'Global Equity Growth ETP',
    date: '2 hours ago',
  },
  {
    id: 2,
    action: 'Viewed',
    product: 'Fixed Income Plus ETP',
    date: '5 hours ago',
  },
  {
    id: 3,
    action: 'Downloaded',
    product: 'Global Investment Outlook 2026',
    date: '1 day ago',
  },
];

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  const handleSignOut = async () => {
    await signOut({ redirect: false });
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
              <p className="mt-2 text-slate-600">
                Welcome back, {session?.user?.name}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/profile"
                className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 transition-colors"
              >
                <User className="h-4 w-4" />
                Profile
              </Link>
              <button
                onClick={handleSignOut}
                className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        {/* Portfolio Overview */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Total Portfolio
              </p>
              <DollarSign className="h-5 w-5 text-slate-400" />
            </div>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {formatCurrency(portfolioStats.totalValue)}
            </p>
            <div className="mt-2 flex items-center gap-1">
              {portfolioStats.dayChange >= 0 ? (
                <TrendingUp className="h-4 w-4 text-green-600" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-600" />
              )}
              <span
                className={`text-sm font-medium ${
                  portfolioStats.dayChange >= 0
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}
              >
                {formatPercentage(portfolioStats.dayChangePercent)} today
              </span>
            </div>
          </div>

          <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Day Change</p>
              <BarChart3 className="h-5 w-5 text-slate-400" />
            </div>
            <p className="mt-2 text-3xl font-bold text-green-600">
              {formatCurrency(portfolioStats.dayChange)}
            </p>
            <p className="mt-2 text-sm text-slate-500">Since yesterday</p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">YTD Return</p>
              <TrendingUp className="h-5 w-5 text-slate-400" />
            </div>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {formatPercentage(portfolioStats.ytdReturn)}
            </p>
            <p className="mt-2 text-sm text-slate-500">Year to date</p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Saved Products
              </p>
              <Bookmark className="h-5 w-5 text-slate-400" />
            </div>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {savedProducts.length}
            </p>
            <p className="mt-2 text-sm text-slate-500">Active watchlist</p>
          </div>
        </div>

        {/* Asset Allocation */}
        <div className="mt-8 rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">
            Asset Allocation
          </h2>
          <div className="mt-6 space-y-4">
            {Object.entries(portfolioStats.allocation).map(([asset, percent]) => (
              <div key={asset}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700 capitalize">
                    {asset}
                  </span>
                  <span className="text-slate-900">{percent}%</span>
                </div>
                <div className="mt-2 h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-600 rounded-full"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Saved Products */}
          <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Saved Products
              </h2>
              <Link
                href="/etps"
                className="text-sm font-medium text-primary-600 hover:text-primary-500"
              >
                View all
              </Link>
            </div>
            <div className="mt-6 space-y-4">
              {savedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between border-b border-slate-200 pb-4 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium text-slate-900">{product.name}</p>
                    <p className="text-sm text-slate-500">{product.ticker}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">
                      {formatCurrency(product.nav)}
                    </p>
                    <p
                      className={`text-sm ${
                        product.navChange >= 0
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {formatPercentage(product.navChange)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Activity
            </h2>
            <div className="mt-6 space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 border-b border-slate-200 pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary-100">
                    <Bookmark className="h-4 w-4 text-primary-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-900">
                      <span className="font-medium">{activity.action}</span>{' '}
                      {activity.product}
                    </p>
                    <p className="text-xs text-slate-500">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 rounded-lg bg-gradient-to-br from-primary-600 to-primary-800 p-8">
          <h2 className="text-2xl font-bold text-white">
            Explore More Investment Opportunities
          </h2>
          <p className="mt-2 text-primary-100">
            Discover new products and enhance your portfolio
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/etps"
              className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-primary-600 shadow-sm hover:bg-primary-50 transition-colors group"
            >
              Browse ETPs{' '}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/research"
              className="inline-flex items-center gap-2 rounded-md bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-inset ring-white/20 hover:bg-white/20 transition-colors group"
            >
              View Research{' '}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
