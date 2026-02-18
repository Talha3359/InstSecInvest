import Link from 'next/link';
import {
  TrendingUp,
  Shield,
  LineChart,
  Globe,
  ArrowRight,
} from 'lucide-react';
import { etps } from '@/lib/data/etps';
import { marketIndices } from '@/lib/data/market-data';
import { formatCurrency, formatPercentage } from '@/lib/utils';
import HeroSection from '@/components/HeroSection';

export default function HomePage() {
  const featuredETPs = etps.slice(0, 3);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <HeroSection />

      {/* Market Ticker */}
      <section className="border-b border-slate-200 bg-slate-50 py-4">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {marketIndices.map((index) => (
              <div
                key={index.ticker}
                className="flex flex-col space-y-1 text-center"
              >
                <span className="text-xs font-medium text-slate-500">
                  {index.name}
                </span>
                <span className="text-sm font-semibold text-slate-900">
                  {formatCurrency(index.value)}
                </span>
                <span
                  className={`text-xs font-medium ${
                    index.changePercent >= 0
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {formatPercentage(index.changePercent)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to invest with confidence
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Comprehensive platform designed for institutional and sophisticated
              retail investors
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary-600">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  Premium Products
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                  <p className="flex-auto">
                    Access to exclusive ETPs and investment products curated for
                    institutional quality.
                  </p>
                </dd>
              </div>

              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary-600">
                    <LineChart className="h-6 w-6 text-white" />
                  </div>
                  Advanced Analytics
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                  <p className="flex-auto">
                    Professional-grade charts, performance metrics, and risk
                    analysis tools.
                  </p>
                </dd>
              </div>

              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary-600">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  Secure Platform
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                  <p className="flex-auto">
                    Bank-level security with encrypted data and secure
                    authentication protocols.
                  </p>
                </dd>
              </div>

              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary-600">
                    <Globe className="h-6 w-6 text-white" />
                  </div>
                  Global Markets
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                  <p className="flex-auto">
                    Comprehensive coverage of global markets across multiple
                    asset classes.
                  </p>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Featured ETPs */}
      <section className="bg-slate-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Featured Investment Products
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Explore our curated selection of top-performing ETPs
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {featuredETPs.map((etp) => (
              <div
                key={etp.id}
                className="flex flex-col overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-slate-200 hover:shadow-md transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center rounded-md bg-primary-50 px-2 py-1 text-xs font-medium text-primary-700">
                      {etp.ticker}
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        etp.navChange >= 0
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {formatPercentage(etp.navChange)}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {etp.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                    {etp.description}
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-500">NAV</p>
                      <p className="text-lg font-semibold text-slate-900">
                        {formatCurrency(etp.nav)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Yield</p>
                      <p className="text-lg font-semibold text-slate-900">
                        {etp.yield.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border-t border-slate-200 p-6">
                  <Link
                    href={`/etps/${etp.slug}`}
                    className="text-sm font-semibold text-primary-600 hover:text-primary-500 inline-flex items-center"
                  >
                    View details <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/etps"
              className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50 transition-colors"
            >
              View all products
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Trusted by investors worldwide
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                Join thousands of institutional and retail investors
              </p>
            </div>
            <dl className="mt-16 grid grid-cols-1 gap-0.5 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col bg-slate-900 p-8">
                <dt className="text-sm font-semibold leading-6 text-slate-300">
                  Assets Under Management
                </dt>
                <dd className="order-first text-3xl font-semibold tracking-tight text-white">
                  $12.3B+
                </dd>
              </div>
              <div className="flex flex-col bg-slate-900 p-8">
                <dt className="text-sm font-semibold leading-6 text-slate-300">
                  Active Investors
                </dt>
                <dd className="order-first text-3xl font-semibold tracking-tight text-white">
                  45,000+
                </dd>
              </div>
              <div className="flex flex-col bg-slate-900 p-8">
                <dt className="text-sm font-semibold leading-6 text-slate-300">
                  Investment Products
                </dt>
                <dd className="order-first text-3xl font-semibold tracking-tight text-white">
                  250+
                </dd>
              </div>
              <div className="flex flex-col bg-slate-900 p-8">
                <dt className="text-sm font-semibold leading-6 text-slate-300">
                  Countries Served
                </dt>
                <dd className="order-first text-3xl font-semibold tracking-tight text-white">
                  65+
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600">
        <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to start investing?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-100">
              Create your account today and get access to institutional-grade
              investment products and research.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/signup"
                className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary-600 shadow-sm hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
              >
                Get started
              </Link>
              <Link
                href="/about"
                className="text-sm font-semibold leading-6 text-white hover:text-primary-100 transition-colors"
              >
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
