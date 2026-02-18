'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage, languages } from '@/lib/language-context';

const navigationKeys = [
  { key: 'nav.products', href: '/products' },
  { key: 'nav.etps', href: '/etps' },
  { key: 'nav.markets', href: '/markets' },
  { key: 'nav.insights', href: '/insights' },
  { key: 'nav.research', href: '/research' },
  { key: 'nav.pricing', href: '/pricing' },
  { key: 'nav.about', href: '/about' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { t, language, setLanguage, currentLanguage } = useLanguage();

  // Close language menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/instsecinvest.png"
                alt="InstSecInvest Logo"
                width={160}
                height={48}
                className="h-10 w-auto object-contain"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            {navigationKeys.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors',
                  pathname === item.href
                    ? 'text-primary-600'
                    : 'text-slate-700 hover:text-primary-600'
                )}
              >
                {t(item.key)}
              </Link>
            ))}
          </div>

          {/* Right side: Language Selector + Auth */}
          <div className="hidden lg:flex lg:items-center lg:space-x-4">
            {/* Language Selector */}
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-slate-700 hover:text-primary-600 transition-colors rounded-md hover:bg-slate-50"
              >
                <Globe className="h-4 w-4" />
                <span>{currentLanguage.flag}</span>
                <span className="hidden xl:inline">{currentLanguage.code.toUpperCase()}</span>
                <ChevronDown className={cn('h-4 w-4 transition-transform', langMenuOpen && 'rotate-180')} />
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 max-h-96 overflow-y-auto rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                  <div className="p-2 grid grid-cols-2 gap-1">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setLangMenuOpen(false);
                        }}
                        className={cn(
                          'flex items-center space-x-2 px-3 py-2 text-sm rounded-md transition-colors text-left',
                          language === lang.code
                            ? 'bg-primary-50 text-primary-600'
                            : 'text-slate-700 hover:bg-slate-50'
                        )}
                      >
                        <span className="text-base">{lang.flag}</span>
                        <span className="truncate">{lang.nativeName}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/login"
              className="text-sm font-medium text-slate-700 hover:text-primary-600 transition-colors"
            >
              {t('nav.login')}
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors"
            >
              {t('nav.signup')}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center space-x-2">
            {/* Mobile Language Selector */}
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center space-x-1 p-2 text-slate-700 rounded-md hover:bg-slate-50"
              >
                <Globe className="h-5 w-5" />
                <span>{currentLanguage.flag}</span>
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 max-h-80 overflow-y-auto rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                  <div className="p-2 grid grid-cols-2 gap-1">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setLangMenuOpen(false);
                        }}
                        className={cn(
                          'flex items-center space-x-2 px-3 py-2 text-sm rounded-md transition-colors text-left',
                          language === lang.code
                            ? 'bg-primary-50 text-primary-600'
                            : 'text-slate-700 hover:bg-slate-50'
                        )}
                      >
                        <span className="text-base">{lang.flag}</span>
                        <span className="truncate">{lang.nativeName}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-slate-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Toggle menu</span>
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-200">
            <div className="space-y-1">
              {navigationKeys.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className={cn(
                    'block px-3 py-2 rounded-md text-base font-medium',
                    pathname === item.href
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-slate-700 hover:bg-slate-50'
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t(item.key)}
                </Link>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-200 space-y-2">
              <Link
                href="/login"
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.login')}
              </Link>
              <Link
                href="/signup"
                className="block px-3 py-2 rounded-md text-base font-medium bg-primary-600 text-white hover:bg-primary-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.signup')}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
