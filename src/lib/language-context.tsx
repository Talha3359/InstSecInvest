'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type LanguageCode =
  | 'en' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'nl' | 'ru' | 'zh' | 'ja'
  | 'ko' | 'ar' | 'hi' | 'tr' | 'pl' | 'sv' | 'da' | 'no' | 'fi' | 'he';

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  dir: 'ltr' | 'rtl';
}

export const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', dir: 'ltr' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹', dir: 'ltr' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷', dir: 'ltr' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', flag: '🇳🇱', dir: 'ltr' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺', dir: 'ltr' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳', dir: 'ltr' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', dir: 'ltr' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', dir: 'ltr' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷', dir: 'ltr' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', flag: '🇵🇱', dir: 'ltr' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska', flag: '🇸🇪', dir: 'ltr' },
  { code: 'da', name: 'Danish', nativeName: 'Dansk', flag: '🇩🇰', dir: 'ltr' },
  { code: 'no', name: 'Norwegian', nativeName: 'Norsk', flag: '🇳🇴', dir: 'ltr' },
  { code: 'fi', name: 'Finnish', nativeName: 'Suomi', flag: '🇫🇮', dir: 'ltr' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', flag: '🇮🇱', dir: 'rtl' },
];

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
  currentLanguage: Language;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>('en');

  const LANG_VERSION = 'v2';

  useEffect(() => {
    const savedVersion = localStorage.getItem('language_version');
    const saved = localStorage.getItem('language') as LanguageCode;

    if (savedVersion !== LANG_VERSION) {
      // First load — reset to English
      localStorage.setItem('language', 'en');
      localStorage.setItem('language_version', LANG_VERSION);
      setLanguageState('en');
    } else if (saved && languages.some(l => l.code === saved)) {
      // Valid saved language — restore it
      setLanguageState(saved);
    } else {
      setLanguageState('en');
      localStorage.setItem('language', 'en');
    }
  }, []);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    localStorage.setItem('language_version', LANG_VERSION); // always save version
    // Update document direction for RTL languages
    const langConfig = languages.find(l => l.code === lang);
    if (langConfig) {
      document.documentElement.dir = langConfig.dir;
      document.documentElement.lang = lang;
    }
  };

  const t = (key: string): string => {
    const translations = getTranslations(language);
    return translations[key] || key;
  };

  const currentLanguage = languages.find(l => l.code === language) || languages[0];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, currentLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

// Translations for all 20 languages
function getTranslations(lang: LanguageCode): Record<string, string> {
  const translations: Record<LanguageCode, Record<string, string>> = {
    en: {
      // Navbar
      'nav.products': 'Products',
      'nav.etps': 'ETPs',
      'nav.markets': 'Markets',
      'nav.insights': 'Insights',
      'nav.research': 'Research',
      'nav.pricing': 'Pricing',
      'nav.about': 'About',
      'nav.login': 'Login',
      'nav.signup': 'Sign Up',
      // Hero
      'hero.title': 'Institutional Securities &',
      'hero.titleHighlight': 'Investment Platform',
      'hero.description': 'Access premium investment products, institutional-grade research, and comprehensive market analytics. Built for sophisticated investors who demand excellence.',
      'hero.getStarted': 'Get started',
      'hero.exploreProducts': 'Explore products',
    },
    es: {
      'nav.products': 'Productos',
      'nav.etps': 'ETPs',
      'nav.markets': 'Mercados',
      'nav.insights': 'Análisis',
      'nav.research': 'Investigación',
      'nav.pricing': 'Precios',
      'nav.about': 'Nosotros',
      'nav.login': 'Iniciar sesión',
      'nav.signup': 'Registrarse',
      'hero.title': 'Valores Institucionales e',
      'hero.titleHighlight': 'Plataforma de Inversión',
      'hero.description': 'Acceda a productos de inversión premium, investigación de grado institucional y análisis de mercado integral. Diseñado para inversores sofisticados que exigen excelencia.',
      'hero.getStarted': 'Comenzar',
      'hero.exploreProducts': 'Explorar productos',
    },
    fr: {
      'nav.products': 'Produits',
      'nav.etps': 'ETPs',
      'nav.markets': 'Marchés',
      'nav.insights': 'Analyses',
      'nav.research': 'Recherche',
      'nav.pricing': 'Tarifs',
      'nav.about': 'À propos',
      'nav.login': 'Connexion',
      'nav.signup': 'S\'inscrire',
      'hero.title': 'Titres Institutionnels et',
      'hero.titleHighlight': 'Plateforme d\'Investissement',
      'hero.description': 'Accédez à des produits d\'investissement premium, à des recherches de qualité institutionnelle et à des analyses de marché complètes. Conçu pour les investisseurs avertis qui exigent l\'excellence.',
      'hero.getStarted': 'Commencer',
      'hero.exploreProducts': 'Explorer les produits',
    },
    de: {
      'nav.products': 'Produkte',
      'nav.etps': 'ETPs',
      'nav.markets': 'Märkte',
      'nav.insights': 'Einblicke',
      'nav.research': 'Forschung',
      'nav.pricing': 'Preise',
      'nav.about': 'Über uns',
      'nav.login': 'Anmelden',
      'nav.signup': 'Registrieren',
      'hero.title': 'Institutionelle Wertpapiere &',
      'hero.titleHighlight': 'Investmentplattform',
      'hero.description': 'Zugang zu Premium-Anlageprodukten, institutioneller Forschung und umfassenden Marktanalysen. Entwickelt für anspruchsvolle Anleger, die Exzellenz verlangen.',
      'hero.getStarted': 'Loslegen',
      'hero.exploreProducts': 'Produkte entdecken',
    },
    it: {
      'nav.products': 'Prodotti',
      'nav.etps': 'ETPs',
      'nav.markets': 'Mercati',
      'nav.insights': 'Approfondimenti',
      'nav.research': 'Ricerca',
      'nav.pricing': 'Prezzi',
      'nav.about': 'Chi siamo',
      'nav.login': 'Accedi',
      'nav.signup': 'Registrati',
      'hero.title': 'Titoli Istituzionali e',
      'hero.titleHighlight': 'Piattaforma di Investimento',
      'hero.description': 'Accedi a prodotti di investimento premium, ricerca di livello istituzionale e analisi di mercato complete. Progettato per investitori sofisticati che richiedono eccellenza.',
      'hero.getStarted': 'Inizia',
      'hero.exploreProducts': 'Esplora i prodotti',
    },
    pt: {
      'nav.products': 'Produtos',
      'nav.etps': 'ETPs',
      'nav.markets': 'Mercados',
      'nav.insights': 'Insights',
      'nav.research': 'Pesquisa',
      'nav.pricing': 'Preços',
      'nav.about': 'Sobre',
      'nav.login': 'Entrar',
      'nav.signup': 'Cadastrar',
      'hero.title': 'Valores Institucionais e',
      'hero.titleHighlight': 'Plataforma de Investimento',
      'hero.description': 'Acesse produtos de investimento premium, pesquisa de nível institucional e análises de mercado abrangentes. Construído para investidores sofisticados que exigem excelência.',
      'hero.getStarted': 'Começar',
      'hero.exploreProducts': 'Explorar produtos',
    },
    nl: {
      'nav.products': 'Producten',
      'nav.etps': 'ETPs',
      'nav.markets': 'Markten',
      'nav.insights': 'Inzichten',
      'nav.research': 'Onderzoek',
      'nav.pricing': 'Prijzen',
      'nav.about': 'Over ons',
      'nav.login': 'Inloggen',
      'nav.signup': 'Aanmelden',
      'hero.title': 'Institutionele Effecten &',
      'hero.titleHighlight': 'Beleggingsplatform',
      'hero.description': 'Toegang tot premium beleggingsproducten, institutioneel onderzoek en uitgebreide marktanalyses. Gebouwd voor geavanceerde beleggers die excellentie eisen.',
      'hero.getStarted': 'Aan de slag',
      'hero.exploreProducts': 'Producten verkennen',
    },
    ru: {
      'nav.products': 'Продукты',
      'nav.etps': 'ETPs',
      'nav.markets': 'Рынки',
      'nav.insights': 'Аналитика',
      'nav.research': 'Исследования',
      'nav.pricing': 'Цены',
      'nav.about': 'О нас',
      'nav.login': 'Войти',
      'nav.signup': 'Регистрация',
      'hero.title': 'Институциональные Ценные Бумаги и',
      'hero.titleHighlight': 'Инвестиционная Платформа',
      'hero.description': 'Получите доступ к премиальным инвестиционным продуктам, исследованиям институционального уровня и комплексной аналитике рынка. Создано для искушенных инвесторов, требующих совершенства.',
      'hero.getStarted': 'Начать',
      'hero.exploreProducts': 'Изучить продукты',
    },
    zh: {
      'nav.products': '产品',
      'nav.etps': 'ETPs',
      'nav.markets': '市场',
      'nav.insights': '洞察',
      'nav.research': '研究',
      'nav.pricing': '定价',
      'nav.about': '关于我们',
      'nav.login': '登录',
      'nav.signup': '注册',
      'hero.title': '机构证券与',
      'hero.titleHighlight': '投资平台',
      'hero.description': '获取优质投资产品、机构级研究和全面的市场分析。专为追求卓越的专业投资者打造。',
      'hero.getStarted': '立即开始',
      'hero.exploreProducts': '探索产品',
    },
    ja: {
      'nav.products': '製品',
      'nav.etps': 'ETPs',
      'nav.markets': '市場',
      'nav.insights': 'インサイト',
      'nav.research': 'リサーチ',
      'nav.pricing': '料金',
      'nav.about': '会社概要',
      'nav.login': 'ログイン',
      'nav.signup': '新規登録',
      'hero.title': '機関投資家向け証券と',
      'hero.titleHighlight': '投資プラットフォーム',
      'hero.description': 'プレミアム投資商品、機関投資家レベルのリサーチ、包括的な市場分析にアクセス。卓越性を求める洗練された投資家のために構築されました。',
      'hero.getStarted': '始める',
      'hero.exploreProducts': '製品を探す',
    },
    ko: {
      'nav.products': '제품',
      'nav.etps': 'ETPs',
      'nav.markets': '시장',
      'nav.insights': '인사이트',
      'nav.research': '리서치',
      'nav.pricing': '요금',
      'nav.about': '회사 소개',
      'nav.login': '로그인',
      'nav.signup': '가입하기',
      'hero.title': '기관 증권 및',
      'hero.titleHighlight': '투자 플랫폼',
      'hero.description': '프리미엄 투자 상품, 기관급 리서치, 종합 시장 분석에 액세스하세요. 탁월함을 요구하는 정교한 투자자를 위해 구축되었습니다.',
      'hero.getStarted': '시작하기',
      'hero.exploreProducts': '제품 탐색',
    },
    ar: {
      'nav.products': 'المنتجات',
      'nav.etps': 'ETPs',
      'nav.markets': 'الأسواق',
      'nav.insights': 'رؤى',
      'nav.research': 'البحث',
      'nav.pricing': 'الأسعار',
      'nav.about': 'من نحن',
      'nav.login': 'تسجيل الدخول',
      'nav.signup': 'إنشاء حساب',
      'hero.title': 'الأوراق المالية المؤسسية و',
      'hero.titleHighlight': 'منصة الاستثمار',
      'hero.description': 'الوصول إلى منتجات استثمارية متميزة، وأبحاث مؤسسية، وتحليلات سوقية شاملة. مصمم للمستثمرين المتطورين الذين يطلبون التميز.',
      'hero.getStarted': 'ابدأ الآن',
      'hero.exploreProducts': 'استكشف المنتجات',
    },
    hi: {
      'nav.products': 'उत्पाद',
      'nav.etps': 'ETPs',
      'nav.markets': 'बाज़ार',
      'nav.insights': 'अंतर्दृष्टि',
      'nav.research': 'अनुसंधान',
      'nav.pricing': 'मूल्य निर्धारण',
      'nav.about': 'हमारे बारे में',
      'nav.login': 'लॉग इन करें',
      'nav.signup': 'साइन अप करें',
      'hero.title': 'संस्थागत प्रतिभूतियां और',
      'hero.titleHighlight': 'निवेश प्लेटफार्म',
      'hero.description': 'प्रीमियम निवेश उत्पादों, संस्थागत-स्तर के अनुसंधान और व्यापक बाज़ार विश्लेषण तक पहुंच। उत्कृष्टता की मांग करने वाले परिष्कृत निवेशकों के लिए बनाया गया।',
      'hero.getStarted': 'शुरू करें',
      'hero.exploreProducts': 'उत्पाद देखें',
    },
    tr: {
      'nav.products': 'Ürünler',
      'nav.etps': 'ETPs',
      'nav.markets': 'Piyasalar',
      'nav.insights': 'İçgörüler',
      'nav.research': 'Araştırma',
      'nav.pricing': 'Fiyatlandırma',
      'nav.about': 'Hakkımızda',
      'nav.login': 'Giriş Yap',
      'nav.signup': 'Kayıt Ol',
      'hero.title': 'Kurumsal Menkul Kıymetler ve',
      'hero.titleHighlight': 'Yatırım Platformu',
      'hero.description': 'Premium yatırım ürünlerine, kurumsal düzeyde araştırmaya ve kapsamlı piyasa analizlerine erişin. Mükemmellik talep eden sofistike yatırımcılar için tasarlandı.',
      'hero.getStarted': 'Başla',
      'hero.exploreProducts': 'Ürünleri keşfet',
    },
    pl: {
      'nav.products': 'Produkty',
      'nav.etps': 'ETPs',
      'nav.markets': 'Rynki',
      'nav.insights': 'Analizy',
      'nav.research': 'Badania',
      'nav.pricing': 'Cennik',
      'nav.about': 'O nas',
      'nav.login': 'Zaloguj się',
      'nav.signup': 'Zarejestruj się',
      'hero.title': 'Instytucjonalne Papiery Wartościowe i',
      'hero.titleHighlight': 'Platforma Inwestycyjna',
      'hero.description': 'Dostęp do premium produktów inwestycyjnych, badań na poziomie instytucjonalnym i kompleksowych analiz rynkowych. Stworzone dla wyrafinowanych inwestorów wymagających doskonałości.',
      'hero.getStarted': 'Rozpocznij',
      'hero.exploreProducts': 'Poznaj produkty',
    },
    sv: {
      'nav.products': 'Produkter',
      'nav.etps': 'ETPs',
      'nav.markets': 'Marknader',
      'nav.insights': 'Insikter',
      'nav.research': 'Forskning',
      'nav.pricing': 'Priser',
      'nav.about': 'Om oss',
      'nav.login': 'Logga in',
      'nav.signup': 'Registrera dig',
      'hero.title': 'Institutionella Värdepapper och',
      'hero.titleHighlight': 'Investeringsplattform',
      'hero.description': 'Tillgång till premiuminvesteringsprodukter, institutionell forskning och omfattande marknadsanalys. Byggt för sofistikerade investerare som kräver excellens.',
      'hero.getStarted': 'Kom igång',
      'hero.exploreProducts': 'Utforska produkter',
    },
    da: {
      'nav.products': 'Produkter',
      'nav.etps': 'ETPs',
      'nav.markets': 'Markeder',
      'nav.insights': 'Indsigter',
      'nav.research': 'Forskning',
      'nav.pricing': 'Priser',
      'nav.about': 'Om os',
      'nav.login': 'Log ind',
      'nav.signup': 'Tilmeld dig',
      'hero.title': 'Institutionelle Værdipapirer og',
      'hero.titleHighlight': 'Investeringsplatform',
      'hero.description': 'Adgang til premium investeringsprodukter, institutionel forskning og omfattende markedsanalyse. Bygget til sofistikerede investorer, der kræver ekspertise.',
      'hero.getStarted': 'Kom i gang',
      'hero.exploreProducts': 'Udforsk produkter',
    },
    no: {
      'nav.products': 'Produkter',
      'nav.etps': 'ETPs',
      'nav.markets': 'Markeder',
      'nav.insights': 'Innsikt',
      'nav.research': 'Forskning',
      'nav.pricing': 'Priser',
      'nav.about': 'Om oss',
      'nav.login': 'Logg inn',
      'nav.signup': 'Registrer deg',
      'hero.title': 'Institusjonelle Verdipapirer og',
      'hero.titleHighlight': 'Investeringsplattform',
      'hero.description': 'Tilgang til premium investeringsprodukter, institusjonell forskning og omfattende markedsanalyse. Bygget for sofistikerte investorer som krever perfeksjon.',
      'hero.getStarted': 'Kom i gang',
      'hero.exploreProducts': 'Utforsk produkter',
    },
    fi: {
      'nav.products': 'Tuotteet',
      'nav.etps': 'ETPs',
      'nav.markets': 'Markkinat',
      'nav.insights': 'Näkemykset',
      'nav.research': 'Tutkimus',
      'nav.pricing': 'Hinnoittelu',
      'nav.about': 'Tietoa meistä',
      'nav.login': 'Kirjaudu sisään',
      'nav.signup': 'Rekisteröidy',
      'hero.title': 'Institutionaaliset Arvopaperit ja',
      'hero.titleHighlight': 'Sijoitusalusta',
      'hero.description': 'Pääsy premium-sijoitustuotteisiin, institutionaaliseen tutkimukseen ja kattavaan markkina-analyysiin. Rakennettu kehittyneille sijoittajille, jotka vaativat erinomaisuutta.',
      'hero.getStarted': 'Aloita',
      'hero.exploreProducts': 'Tutustu tuotteisiin',
    },
    he: {
      'nav.products': 'מוצרים',
      'nav.etps': 'ETPs',
      'nav.markets': 'שווקים',
      'nav.insights': 'תובנות',
      'nav.research': 'מחקר',
      'nav.pricing': 'תמחור',
      'nav.about': 'אודות',
      'nav.login': 'התחברות',
      'nav.signup': 'הרשמה',
      'hero.title': 'ניירות ערך מוסדיים ו',
      'hero.titleHighlight': 'פלטפורמת השקעות',
      'hero.description': 'גישה למוצרי השקעה פרימיום, מחקר ברמה מוסדית וניתוח שוק מקיף. נבנה עבור משקיעים מתוחכמים הדורשים מצוינות.',
      'hero.getStarted': 'התחל',
      'hero.exploreProducts': 'חקור מוצרים',
    },
  };

  return translations[lang] || translations.en;
}
