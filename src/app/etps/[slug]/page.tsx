import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, TrendingUp, TrendingDown } from 'lucide-react';
import { getETPBySlug } from '@/lib/data/etps';
import { formatCurrency, formatPercentage, formatDate } from '@/lib/utils';

export default function ETPDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const etp = getETPBySlug(params.slug);

  if (!etp) {
    notFound();
  }

  const performanceData = [
    { period: 'YTD', value: etp.performance.ytd },
    { period: '1 Month', value: etp.performance.oneMonth },
    { period: '3 Months', value: etp.performance.threeMonths },
    { period: '6 Months', value: etp.performance.sixMonths },
    { period: '1 Year', value: etp.performance.oneYear },
    { period: '3 Years', value: etp.performance.threeYears },
    { period: '5 Years', value: etp.performance.fiveYears || 0 },
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <Link
            href="/etps"
            className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-900 mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to ETPs
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center rounded-md bg-primary-600 px-3 py-1 text-sm font-semibold text-white">
                  {etp.ticker}
                </span>
                <span className="inline-flex items-center rounded-md bg-slate-200 px-3 py-1 text-sm font-medium text-slate-700">
                  {etp.category}
                </span>
              </div>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {etp.name}
              </h1>
              <p className="mt-4 text-lg text-slate-600 max-w-3xl">
                {etp.description}
              </p>
            </div>

            <div className="mt-6 lg:mt-0 lg:ml-8 flex-shrink-0">
              <div className="text-right">
                <p className="text-sm text-slate-500">Net Asset Value</p>
                <p className="mt-1 text-4xl font-bold text-slate-900">
                  {formatCurrency(etp.nav)}
                </p>
                <p
                  className={`mt-2 text-lg font-semibold flex items-center justify-end ${
                    etp.navChange >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {etp.navChange >= 0 ? (
                    <TrendingUp className="mr-1 h-5 w-5" />
                  ) : (
                    <TrendingDown className="mr-1 h-5 w-5" />
                  )}
                  {formatPercentage(etp.navChange)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900">Key Metrics</h2>
        <dl className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-lg bg-slate-50 p-4">
            <dt className="text-sm font-medium text-slate-500">AUM</dt>
            <dd className="mt-2 text-2xl font-semibold text-slate-900">
              ${(etp.aum / 1000000000).toFixed(2)}B
            </dd>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <dt className="text-sm font-medium text-slate-500">Expense Ratio</dt>
            <dd className="mt-2 text-2xl font-semibold text-slate-900">
              {etp.expenseRatio}%
            </dd>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <dt className="text-sm font-medium text-slate-500">Yield</dt>
            <dd className="mt-2 text-2xl font-semibold text-slate-900">
              {etp.yield.toFixed(2)}%
            </dd>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <dt className="text-sm font-medium text-slate-500">Risk Score</dt>
            <dd className="mt-2 text-2xl font-semibold text-slate-900">
              {etp.riskScore}/10
            </dd>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <dt className="text-sm font-medium text-slate-500">Volume</dt>
            <dd className="mt-2 text-2xl font-semibold text-slate-900">
              {(etp.volume / 1000000).toFixed(2)}M
            </dd>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <dt className="text-sm font-medium text-slate-500">Inception</dt>
            <dd className="mt-2 text-lg font-semibold text-slate-900">
              {formatDate(etp.inceptionDate)}
            </dd>
          </div>
        </dl>
      </div>

      {/* Performance */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">Performance</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {performanceData.map((item) => (
              <div key={item.period} className="rounded-lg bg-white p-4 text-center shadow-sm ring-1 ring-slate-200">
                <p className="text-xs font-medium text-slate-500">
                  {item.period}
                </p>
                <p
                  className={`mt-2 text-xl font-bold ${
                    item.value >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {item.value ? formatPercentage(item.value) : 'N/A'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Holdings */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900">Top Holdings</h2>
        <div className="mt-6 overflow-hidden rounded-lg shadow ring-1 ring-slate-200">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="py-3.5 pl-6 pr-3 text-left text-sm font-semibold text-slate-900">
                  Holding
                </th>
                <th className="px-3 py-3.5 text-right text-sm font-semibold text-slate-900">
                  % of Portfolio
                </th>
                <th className="px-3 py-3.5 text-right text-sm font-semibold text-slate-900">
                  <span className="sr-only">Visual</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {etp.topHoldings.map((holding, index) => (
                <tr key={index}>
                  <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-slate-900">
                    {holding.name}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500 text-right">
                    {holding.percentage.toFixed(2)}%
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm">
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full"
                        style={{ width: `${holding.percentage * 4}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Highlights */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">Product Highlights</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {etp.highlights.map((highlight, index) => (
              <li key={index} className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-600">
                    <svg
                      className="h-4 w-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <p className="ml-3 text-sm text-slate-700">{highlight}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="rounded-2xl bg-primary-600 px-6 py-10 sm:px-12 lg:px-16">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white">
                Interested in this product?
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-100">
                Create an account to save products, track performance, and access
                detailed analytics.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link
                  href="/signup"
                  className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary-600 shadow-sm hover:bg-primary-50 transition-colors"
                >
                  Get started
                </Link>
                <Link
                  href="/contact"
                  className="text-sm font-semibold leading-6 text-white hover:text-primary-100 transition-colors"
                >
                  Contact us <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
