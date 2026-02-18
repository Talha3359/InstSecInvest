import Link from 'next/link';
import { Users, Target, Award, Globe2 } from 'lucide-react';

const values = [
  {
    name: 'Excellence',
    description:
      'We are committed to delivering institutional-quality products and services to all our clients.',
    icon: Award,
  },
  {
    name: 'Innovation',
    description:
      'Continuously evolving our platform with cutting-edge technology and investment solutions.',
    icon: Target,
  },
  {
    name: 'Transparency',
    description:
      'Clear, honest communication and transparent fee structures across all our offerings.',
    icon: Users,
  },
  {
    name: 'Global Perspective',
    description:
      'Providing access to opportunities across global markets with comprehensive research.',
    icon: Globe2,
  },
];

const team = [
  {
    name: 'Sarah Chen',
    role: 'Chief Executive Officer',
    bio: '20+ years in investment management',
  },
  {
    name: 'Michael Roberts',
    role: 'Chief Investment Officer',
    bio: 'Former portfolio manager at leading institutions',
  },
  {
    name: 'Jennifer Wang',
    role: 'Head of Research',
    bio: 'PhD in Economics, CFA charterholder',
  },
  {
    name: 'David Park',
    role: 'Chief Technology Officer',
    bio: 'Expert in fintech and trading platforms',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              About InstSecInvest
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Building the future of institutional-grade investment platforms
            </p>
          </div>
        </div>
      </div>

      {/* Mission Statement */}
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Our Mission
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            InstSecInvest is dedicated to democratizing access to institutional-quality
            investment products and research. We bridge the gap between sophisticated
            financial institutions and individual investors, providing the tools,
            insights, and products necessary to build and manage successful
            investment portfolios.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Our Values
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              The principles that guide everything we do
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
              {values.map((value) => (
                <div key={value.name} className="flex flex-col items-center text-center">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-primary-600">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <dt className="text-xl font-semibold leading-7 text-slate-900">
                    {value.name}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                    <p className="flex-auto">{value.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col items-center border-l-4 border-primary-600 bg-slate-50 px-6 py-8">
            <dt className="text-sm font-medium text-slate-500">Founded</dt>
            <dd className="mt-2 text-4xl font-bold text-slate-900">2015</dd>
          </div>
          <div className="flex flex-col items-center border-l-4 border-primary-600 bg-slate-50 px-6 py-8">
            <dt className="text-sm font-medium text-slate-500">Team Members</dt>
            <dd className="mt-2 text-4xl font-bold text-slate-900">250+</dd>
          </div>
          <div className="flex flex-col items-center border-l-4 border-primary-600 bg-slate-50 px-6 py-8">
            <dt className="text-sm font-medium text-slate-500">Global Offices</dt>
            <dd className="mt-2 text-4xl font-bold text-slate-900">12</dd>
          </div>
          <div className="flex flex-col items-center border-l-4 border-primary-600 bg-slate-50 px-6 py-8">
            <dt className="text-sm font-medium text-slate-500">
              Client Satisfaction
            </dt>
            <dd className="mt-2 text-4xl font-bold text-slate-900">98%</dd>
          </div>
        </dl>
      </div>

      {/* Leadership Team */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Leadership Team
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Experienced professionals from leading financial institutions
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200"
              >
                <div className="h-20 w-20 rounded-full bg-slate-200 mb-4"></div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary-600">
                  {member.role}
                </p>
                <p className="mt-2 text-sm text-slate-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="rounded-2xl bg-primary-600 px-6 py-16 sm:px-12 lg:px-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Join us on our journey
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-100">
              Be part of the future of investing. Create your account today.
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
  );
}
