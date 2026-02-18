'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { ArrowLeft, Mail, User, Calendar } from 'lucide-react';

export default function ProfilePage() {
  const { data: session, status } = useSession();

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

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-slate-900 mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-slate-900">Profile Settings</h1>
          <p className="mt-2 text-slate-600">
            Manage your account information and preferences
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
        {/* Profile Information */}
        <div className="rounded-lg bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-xl font-semibold text-slate-900">
            Personal Information
          </h2>
          <div className="mt-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Full Name
              </label>
              <div className="mt-2 flex items-center gap-3 rounded-md border border-slate-300 px-3 py-2">
                <User className="h-5 w-5 text-slate-400" />
                <span className="text-slate-900">{session?.user?.name}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Email Address
              </label>
              <div className="mt-2 flex items-center gap-3 rounded-md border border-slate-300 px-3 py-2">
                <Mail className="h-5 w-5 text-slate-400" />
                <span className="text-slate-900">{session?.user?.email}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Member Since
              </label>
              <div className="mt-2 flex items-center gap-3 rounded-md border border-slate-300 px-3 py-2">
                <Calendar className="h-5 w-5 text-slate-400" />
                <span className="text-slate-900">February 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Account Settings */}
        <div className="mt-8 rounded-lg bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-xl font-semibold text-slate-900">
            Account Settings
          </h2>
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between py-4 border-b border-slate-200">
              <div>
                <h3 className="text-sm font-medium text-slate-900">
                  Email Notifications
                </h3>
                <p className="text-sm text-slate-500">
                  Receive updates about your investments
                </p>
              </div>
              <button className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-primary-600 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2">
                <span className="translate-x-5 inline-block h-5 w-5 transform rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div className="flex items-center justify-between py-4 border-b border-slate-200">
              <div>
                <h3 className="text-sm font-medium text-slate-900">
                  Market Alerts
                </h3>
                <p className="text-sm text-slate-500">
                  Get notified about significant market movements
                </p>
              </div>
              <button className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-primary-600 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2">
                <span className="translate-x-5 inline-block h-5 w-5 transform rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div className="flex items-center justify-between py-4">
              <div>
                <h3 className="text-sm font-medium text-slate-900">
                  Weekly Newsletter
                </h3>
                <p className="text-sm text-slate-500">
                  Receive our weekly market insights
                </p>
              </div>
              <button className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2">
                <span className="translate-x-0 inline-block h-5 w-5 transform rounded-full bg-white transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Subscription */}
        <div className="mt-8 rounded-lg bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-xl font-semibold text-slate-900">Subscription</h2>
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Current Plan: <span className="text-primary-600">Basic</span>
                </p>
                <p className="text-sm text-slate-500">
                  Free access to basic features
                </p>
              </div>
              <Link
                href="/pricing"
                className="rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-500 transition-colors"
              >
                Upgrade Plan
              </Link>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="mt-8 rounded-lg bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-xl font-semibold text-slate-900">
            Security & Privacy
          </h2>
          <div className="mt-6 space-y-4">
            <button className="w-full text-left py-3 px-4 rounded-md border border-slate-300 hover:bg-slate-50 transition-colors">
              <p className="text-sm font-medium text-slate-900">
                Change Password
              </p>
              <p className="text-sm text-slate-500">
                Update your password regularly for security
              </p>
            </button>

            <button className="w-full text-left py-3 px-4 rounded-md border border-slate-300 hover:bg-slate-50 transition-colors">
              <p className="text-sm font-medium text-slate-900">
                Two-Factor Authentication
              </p>
              <p className="text-sm text-slate-500">
                Add an extra layer of security
              </p>
            </button>

            <button className="w-full text-left py-3 px-4 rounded-md border border-red-300 hover:bg-red-50 transition-colors">
              <p className="text-sm font-medium text-red-900">
                Delete Account
              </p>
              <p className="text-sm text-red-600">
                Permanently delete your account and data
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
