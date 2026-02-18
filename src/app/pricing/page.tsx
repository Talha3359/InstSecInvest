'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Check, Loader2 } from 'lucide-react';

const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: { monthly: 0, yearly: 0 },
    description: 'Essential market access for individual investors',
    features: [
      'Access to market overview',
      'Basic ETP listings',
      'Limited research articles',
      'Daily market updates',
      'Email support',
      'Mobile app access',
    ],
    cta: 'Get started',
    highlighted: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    price: { monthly: 499, yearly: 4990 },
    description: 'Advanced tools for active traders and investors',
    features: [
      'All Basic features',
      'Full ETP database access',
      'Advanced analytics & charts',
      'Unlimited research reports',
      'Real-time market data',
      'Portfolio tracking tools',
      'Priority email support',
      'Quarterly strategy calls',
    ],
    cta: 'Subscribe Now',
    highlighted: true,
  },
  {
    id: 'institutional',
    name: 'Institutional',
    price: { monthly: 2499, yearly: 24990 },
    description: 'Complete platform access for institutions',
    features: [
      'All Professional features',
      'Dedicated account manager',
      'Custom research requests',
      'API access',
      'White-label solutions',
      'Institutional-grade analytics',
      'Multi-user licenses',
      '24/7 phone support',
      'On-site training available',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
];

function PricingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Check for canceled payment
  const canceled = searchParams.get('canceled');

  const handleSelectPlan = async (planId: string) => {
    setError(null);
    setLoadingPlan(planId);

    try {
      // Basic plan - redirect to signup
      if (planId === 'basic') {
        router.push('/signup?plan=basic');
        return;
      }

      // Institutional plan - redirect to contact
      if (planId === 'institutional') {
        router.push('/contact?plan=institutional');
        return;
      }

      // Professional plan - redirect to Stripe checkout
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plan: planId,
          billingPeriod,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      // Redirect to Stripe Checkout
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      console.error('Checkout error:', err);
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Pricing Plans
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Choose the perfect plan for your investment needs
            </p>
          </div>
        </div>
      </div>

      {/* Canceled Payment Notice */}
      {canceled && (
        <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-8">
          <div className="rounded-md bg-yellow-50 p-4">
            <div className="flex">
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">
                  Payment Canceled
                </h3>
                <p className="mt-2 text-sm text-yellow-700">
                  Your payment was canceled. Feel free to choose a plan when you&apos;re ready.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Error Notice */}
      {error && (
        <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-8">
          <div className="rounded-md bg-red-50 p-4">
            <div className="flex">
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <p className="mt-2 text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Billing Toggle */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex justify-center">
          <div className="relative flex rounded-lg bg-slate-100 p-1">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`relative rounded-md px-6 py-2 text-sm font-semibold transition-all ${
                billingPeriod === 'monthly'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`relative rounded-md px-6 py-2 text-sm font-semibold transition-all ${
                billingPeriod === 'yearly'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Yearly
              <span className="ml-1 text-xs text-green-600 font-medium">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl p-8 ${
                plan.highlighted
                  ? 'border-2 border-primary-600 shadow-xl'
                  : 'border border-slate-200 shadow-sm'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-primary-600 px-4 py-1 text-sm font-semibold text-white">
                    Recommended
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-bold text-slate-900">{plan.name}</h3>
              <p className="mt-4 text-sm text-slate-600">{plan.description}</p>

              <div className="mt-6">
                <span className="text-5xl font-bold tracking-tight text-slate-900">
                  ${plan.price[billingPeriod].toLocaleString()}
                </span>
                {plan.price.monthly > 0 && (
                  <span className="text-base font-medium text-slate-500">
                    /{billingPeriod === 'monthly' ? 'month' : 'year'}
                  </span>
                )}
              </div>

              <ul className="mt-8 space-y-4 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <div className="flex-shrink-0">
                      <Check className="h-5 w-5 text-primary-600" />
                    </div>
                    <span className="ml-3 text-sm text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSelectPlan(plan.id)}
                disabled={loadingPlan !== null}
                className={`mt-8 flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  plan.highlighted
                    ? 'bg-primary-600 text-white hover:bg-primary-500'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {loadingPlan === plan.id ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  plan.cta
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Secure Payment Badge */}
        <div className="mt-12 flex flex-col items-center justify-center space-y-2">
          <div className="flex items-center space-x-2 text-slate-500">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-sm">Secure payment powered by Stripe</span>
          </div>
          <p className="text-xs text-slate-400">
            Your payment information is encrypted and secure
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-slate-900">
              Frequently asked questions
            </h2>
          </div>
          <div className="mx-auto mt-16 max-w-3xl space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Can I switch plans later?
              </h3>
              <p className="mt-2 text-base text-slate-600">
                Yes, you can upgrade or downgrade your plan at any time. Changes
                will be reflected in your next billing cycle.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Is there a free trial?
              </h3>
              <p className="mt-2 text-base text-slate-600">
                Yes, we offer a 14-day free trial for the Professional plan. No
                credit card required.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                What payment methods do you accept?
              </h3>
              <p className="mt-2 text-base text-slate-600">
                We accept all major credit cards, wire transfers for
                institutional clients, and ACH payments.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Can I cancel anytime?
              </h3>
              <p className="mt-2 text-base text-slate-600">
                Yes, you can cancel your subscription at any time. You&apos;ll
                continue to have access until the end of your billing period.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="rounded-2xl bg-primary-600 px-6 py-16 sm:px-12 lg:px-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Need a custom plan?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-100">
              Contact our sales team to discuss custom pricing for larger
              organizations or specific requirements.
            </p>
            <div className="mt-10">
              <Link
                href="/contact"
                className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary-600 shadow-sm hover:bg-primary-50 transition-colors"
              >
                Contact sales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
      </div>
    }>
      <PricingContent />
    </Suspense>
  );
}
