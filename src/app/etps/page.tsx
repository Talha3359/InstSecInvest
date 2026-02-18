'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, Filter } from 'lucide-react';
import { etps, etpCategories } from '@/lib/data/etps';
import { formatCurrency, formatPercentage } from '@/lib/utils';

export default function ETFsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredETPs = etps.filter((etp) => {
    const matchesCategory =
      selectedCategory === 'All' || etp.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      etp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      etp.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      etp.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Exchange-Traded Products
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Explore our comprehensive range of ETPs across multiple asset
              classes and investment strategies
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Search ETPs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full rounded-md border-0 py-2 pl-10 pr-3 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto">
              {etpCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-primary-600 text-white'
                      : 'bg-white text-slate-700 ring-1 ring-inset ring-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 text-sm text-slate-600">
            Showing {filteredETPs.length} product{filteredETPs.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>

      {/* ETP Grid */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {filteredETPs.length === 0 ? (
          <div className="text-center py-12">
            <Filter className="mx-auto h-12 w-12 text-slate-400" />
            <h3 className="mt-2 text-sm font-semibold text-slate-900">
              No products found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredETPs.map((etp) => (
              <div
                key={etp.id}
                className="flex flex-col overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-slate-200 hover:shadow-md transition-shadow"
              >
                <div className="p-6 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center rounded-md bg-primary-50 px-2 py-1 text-xs font-medium text-primary-700">
                      {etp.ticker}
                    </span>
                    <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                      {etp.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {etp.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                    {etp.description}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-500">NAV</p>
                      <p className="text-base font-semibold text-slate-900">
                        {formatCurrency(etp.nav)}
                      </p>
                      <p
                        className={`text-xs font-medium ${
                          etp.navChange >= 0
                            ? 'text-green-600'
                            : 'text-red-600'
                        }`}
                      >
                        {formatPercentage(etp.navChange)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">1Y Return</p>
                      <p className="text-base font-semibold text-slate-900">
                        {formatPercentage(etp.performance.oneYear)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-slate-500">Expense: </span>
                      <span className="font-medium text-slate-900">
                        {etp.expenseRatio}%
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500">AUM: </span>
                      <span className="font-medium text-slate-900">
                        ${(etp.aum / 1000000000).toFixed(2)}B
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200 p-6">
                  <Link
                    href={`/etps/${etp.slug}`}
                    className="text-sm font-semibold text-primary-600 hover:text-primary-500 inline-flex items-center group"
                  >
                    View details{' '}
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
