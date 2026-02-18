import Link from 'next/link';
import { Clock, User, ArrowRight } from 'lucide-react';
import { insights } from '@/lib/data/market-data';
import { formatDate } from '@/lib/utils';

const categories = ['All', 'Market Analysis', 'ESG', 'Fixed Income', 'Technology', 'Commodities'];

export default function InsightsPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Market Insights
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Expert analysis, research, and commentary on global markets and
              investment trends
            </p>
          </div>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                className="whitespace-nowrap rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Article */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 p-8 lg:p-12">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8">
            <div>
              <span className="inline-flex items-center rounded-md bg-white/20 px-3 py-1 text-xs font-medium text-white">
                Featured
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {insights[0].title}
              </h2>
              <p className="mt-4 text-lg text-primary-100">
                {insights[0].excerpt}
              </p>
              <div className="mt-6 flex items-center gap-4 text-sm text-primary-100">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {insights[0].author}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {insights[0].readTime} min read
                </div>
              </div>
              <div className="mt-8">
                <Link
                  href="#"
                  className="inline-flex items-center rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary-600 shadow-sm hover:bg-primary-50 transition-colors group"
                >
                  Read article{' '}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900">Latest Insights</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-3">
          {insights.slice(1).map((article) => (
            <article
              key={article.id}
              className="flex flex-col overflow-hidden rounded-lg border border-slate-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex-1 p-6">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded-md bg-primary-50 px-2 py-1 text-xs font-medium text-primary-700">
                    {article.category}
                  </span>
                  <span className="text-xs text-slate-500">
                    {formatDate(article.date)}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-slate-900">
                  {article.title}
                </h3>
                <p className="mt-3 text-base text-slate-600 line-clamp-3">
                  {article.excerpt}
                </p>
              </div>
              <div className="border-t border-slate-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-sm text-slate-500">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {article.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {article.readTime} min
                    </div>
                  </div>
                  <Link
                    href="#"
                    className="text-sm font-semibold text-primary-600 hover:text-primary-500"
                  >
                    Read →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
