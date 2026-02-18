import Link from 'next/link';
import { ArrowRight, TrendingUp, Shield, BarChart3, Globe } from 'lucide-react';

const productCategories = [
  {
    name: 'Exchange-Traded Products',
    description:
      'Access a diverse range of ETPs covering equities, fixed income, commodities, and alternative investments.',
    icon: TrendingUp,
    href: '/etps',
    stats: { products: '250+', aum: '$12.3B' },
  },
  {
    name: 'Managed Portfolios',
    description:
      'Professionally managed multi-asset portfolios designed for various risk profiles and investment objectives.',
    icon: Shield,
    href: '#',
    stats: { products: '45+', aum: '$8.7B' },
  },
  {
    name: 'Alternative Investments',
    description:
      'Access to private equity, hedge funds, real assets, and other alternative investment strategies.',
    icon: BarChart3,
    href: '#',
    stats: { products: '120+', aum: '$15.2B' },
  },
  {
    name: 'Global Markets Access',
    description:
      'Direct access to international markets including emerging markets and frontier economies.',
    icon: Globe,
    href: '#',
    stats: { products: '180+', markets: '65+' },
  },
];

const features = [
  'Comprehensive due diligence on all products',
  'Transparent fee structures',
  'Real-time pricing and analytics',
  'Dedicated institutional support',
  'Portfolio construction tools',
  'Risk management solutions',
];

export default function ProductsPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Investment Products
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Comprehensive range of institutional-quality investment products
              across all major asset classes
            </p>
          </div>
        </div>
      </div>

      {/* Product Categories */}
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {productCategories.map((category) => (
            <div
              key={category.name}
              className="relative rounded-2xl border border-slate-200 p-8 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-600">
                  <category.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {category.name}
                </h3>
              </div>
              <p className="mt-4 text-slate-600">{category.description}</p>
              <dl className="mt-6 flex gap-6">
                {Object.entries(category.stats).map(([key, value]) => (
                  <div key={key}>
                    <dt className="text-sm font-medium text-slate-500 capitalize">
                      {key}
                    </dt>
                    <dd className="mt-1 text-2xl font-semibold text-slate-900">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6">
                <Link
                  href={category.href}
                  className="inline-flex items-center text-sm font-semibold text-primary-600 hover:text-primary-500 group"
                >
                  Explore products{' '}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Why choose our products?
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Every product on our platform meets the highest institutional
              standards
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
              {features.map((feature) => (
                <div key={feature} className="flex items-start">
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
                  <p className="ml-3 text-base leading-7 text-slate-600">
                    {feature}
                  </p>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="rounded-2xl bg-primary-600 px-6 py-16 sm:px-12 lg:px-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to explore our products?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-100">
              Get started today and access institutional-grade investment
              products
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
                Contact sales <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
