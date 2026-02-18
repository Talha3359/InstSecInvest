import Link from 'next/link';
import { FileText, Download, Calendar } from 'lucide-react';
import { researchReports } from '@/lib/data/market-data';
import { formatDate } from '@/lib/utils';

const researchCategories = [
  'Market Outlook',
  'Asset Allocation',
  'ESG Research',
  'Thematic Studies',
  'Regional Analysis',
];

export default function ResearchPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Research & Reports
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Institutional-quality research and in-depth market analysis from
              our expert team
            </p>
          </div>
        </div>
      </div>

      {/* Research Categories */}
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <h2 className="text-sm font-semibold text-slate-900">
            Research Topics
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {researchCategories.map((category) => (
              <span
                key={category}
                className="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-medium text-slate-700 ring-1 ring-inset ring-slate-300"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Reports */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-none">
          <h2 className="text-2xl font-bold text-slate-900">
            Featured Reports
          </h2>
          <div className="mt-8 space-y-6">
            {researchReports.map((report) => (
              <div
                key={report.id}
                className="flex flex-col gap-6 rounded-lg border border-slate-200 p-8 hover:shadow-lg transition-shadow lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100">
                      <FileText className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                        {report.category}
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-slate-900">
                    {report.title}
                  </h3>
                  <p className="mt-2 text-base text-slate-600">
                    {report.description}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {formatDate(report.date)}
                    </div>
                    <div>{report.pages} pages</div>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <Link
                    href={report.downloadUrl}
                    className="inline-flex items-center gap-2 rounded-md bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA for Access */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Access our full research library
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Sign up for an account to access our complete collection of
              research reports, market outlooks, and investment guides.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/signup"
                className="rounded-md bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 transition-colors"
              >
                Get started
              </Link>
              <Link
                href="/pricing"
                className="text-sm font-semibold leading-6 text-slate-900 hover:text-primary-600 transition-colors"
              >
                View pricing <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
