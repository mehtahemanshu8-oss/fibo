import {
  Bars3BottomLeftIcon,
  BanknotesIcon,
  BoltIcon,
  ChartBarIcon,
  ChartPieIcon,
  ChatBubbleLeftEllipsisIcon,
  CloudArrowDownIcon,
  CursorArrowRaysIcon,
  DevicePhoneMobileIcon,
  DocumentCheckIcon,
  GlobeAmericasIcon,
  HeartIcon,
  HomeModernIcon,
  LightBulbIcon,
  LockClosedIcon,
  MoonIcon,
  RocketLaunchIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  SunIcon,
  UserGroupIcon,
  WalletIcon
} from '@heroicons/react/24/solid';
import { BuildingOffice2Icon, LifebuoyIcon, RectangleGroupIcon, ScaleIcon } from '@heroicons/react/24/outline';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useInView, useSpring } from 'framer-motion';
import clsx from 'clsx';
import { resources } from './i18n';

const languageOrder = ['en', 'hi', 'ar', 'vi', 'th'] as const;
type LanguageCode = (typeof languageOrder)[number];

type NavItem = {
  key: keyof typeof resources.en.translation.nav;
  icon: React.ElementType;
  accent: string;
  submenu: {
    key: string;
    href: string;
    icon: React.ElementType;
  }[];
};

const navStructure: NavItem[] = [
  {
    key: 'company',
    icon: BuildingOffice2Icon,
    accent: 'from-brand-500/90 via-brand-400/80 to-brand-600/80',
    submenu: [
      { key: 'nav.companyItems.about', href: '#about', icon: HomeModernIcon },
      { key: 'nav.companyItems.awards', href: '#awards', icon: SparklesIcon },
      { key: 'nav.companyItems.license', href: '#legal', icon: ShieldCheckIcon },
      { key: 'nav.companyItems.funds', href: '#security', icon: LockClosedIcon },
      { key: 'nav.companyItems.nbp', href: '#security', icon: BanknotesIcon },
      { key: 'nav.companyItems.sponsorships', href: '#sponsorships', icon: HeartIcon }
    ]
  },
  {
    key: 'trading',
    icon: ChartPieIcon,
    accent: 'from-brand-600/90 via-indigo-500/80 to-sky-500/70',
    submenu: [
      { key: 'nav.tradingItems.instruments', href: '#markets', icon: RectangleGroupIcon },
      { key: 'nav.tradingItems.forex', href: '#markets', icon: GlobeAmericasIcon },
      { key: 'nav.tradingItems.commodities', href: '#markets', icon: BoltIcon },
      { key: 'nav.tradingItems.indices', href: '#markets', icon: ChartBarIcon },
      { key: 'nav.tradingItems.shares', href: '#markets', icon: CursorArrowRaysIcon },
      { key: 'nav.tradingItems.advantages', href: '#markets', icon: RocketLaunchIcon },
      { key: 'nav.tradingItems.spreads', href: '#accounts', icon: Bars3BottomLeftIcon },
      { key: 'nav.tradingItems.quotes', href: '#live-quotes', icon: SparklesIcon }
    ]
  },
  {
    key: 'accounts',
    icon: WalletIcon,
    accent: 'from-brand-700/90 via-sky-500/70 to-brand-600/60',
    submenu: [
      { key: 'nav.accountItems.types', href: '#accounts', icon: DocumentCheckIcon },
      { key: 'nav.accountItems.islamic', href: '#islamic-account', icon: StarIcon },
      { key: 'nav.accountItems.demo', href: '#demo-account', icon: SparklesIcon },
      { key: 'nav.accountItems.funding', href: '#funding', icon: BanknotesIcon }
    ]
  },
  {
    key: 'platforms',
    icon: DevicePhoneMobileIcon,
    accent: 'from-brand-600/90 via-blue-500/80 to-teal-500/70',
    submenu: [
      { key: 'nav.platformItems.overview', href: '#platforms', icon: RectangleGroupIcon },
      { key: 'nav.platformItems.mt5', href: '#platforms', icon: ChartBarIcon },
      { key: 'nav.platformItems.web', href: '#platforms', icon: CloudArrowDownIcon }
    ]
  },
  {
    key: 'partnerships',
    icon: UserGroupIcon,
    accent: 'from-brand-700/90 via-purple-500/80 to-pink-500/70',
    submenu: [
      { key: 'nav.partnerItems.ib', href: '#partnerships', icon: UserGroupIcon },
      { key: 'nav.partnerItems.africa', href: '#partnerships', icon: GlobeAmericasIcon }
    ]
  },
  {
    key: 'learning',
    icon: LightBulbIcon,
    accent: 'from-brand-500/90 via-amber-500/80 to-orange-500/70',
    submenu: [
      { key: 'nav.learningItems.overview', href: '#learning', icon: SparklesIcon },
      { key: 'nav.learningItems.insights', href: '#learning', icon: ChartBarIcon }
    ]
  },
  {
    key: 'legal',
    icon: ScaleIcon,
    accent: 'from-slate-600/90 via-brand-500/70 to-slate-700/70',
    submenu: [
      { key: 'nav.legalItems.risk', href: '#legal', icon: ShieldCheckIcon },
      { key: 'nav.legalItems.aml', href: '#legal', icon: DocumentCheckIcon },
      { key: 'nav.legalItems.privacy', href: '#legal', icon: LockClosedIcon },
      { key: 'nav.legalItems.terms', href: '#legal', icon: DocumentCheckIcon }
    ]
  },
  {
    key: 'support',
    icon: LifebuoyIcon,
    accent: 'from-brand-500/90 via-emerald-500/70 to-teal-500/70',
    submenu: [
      { key: 'nav.supportItems.contact', href: '#contact', icon: ChatBubbleLeftEllipsisIcon }
    ]
  }
];

const heroImage =
  'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80';

const AnimatedCounter: React.FC<{ value: number; suffix?: string; decimals?: number }> = ({
  value,
  suffix = '',
  decimals = 0
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const motionValue = useSpring(0, { stiffness: 40, damping: 15 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) {
      motionValue.set(value);
    }
  }, [inView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = motionValue.on('change', latest => {
      const formatted = Number(latest.toFixed(decimals));
      setDisplay(formatted);
    });
    return () => unsubscribe();
  }, [motionValue, decimals]);

  return (
    <span ref={ref} className="font-semibold tracking-tight">
      {display.toLocaleString()} {suffix}
    </span>
  );
};

const SectionShell: React.FC<{ id: string; children: React.ReactNode; className?: string }> = ({
  id,
  children,
  className
}) => (
  <section id={id} className={clsx('py-24 sm:py-28', className)}>
    <div className="mx-auto max-w-7xl px-6 lg:px-10">{children}</div>
  </section>
);

const App: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const stored = window.localStorage.getItem('onsafx-theme');
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  });
  const [openNavKey, setOpenNavKey] = useState<string | null>(null);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('onsafx-theme', theme);
  }, [theme]);

  useEffect(() => {
    const dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  const handleLanguageChange = (code: LanguageCode) => {
    i18n.changeLanguage(code);
  };

  const heroStats = useMemo(
    () => [
      { label: t('hero.statClients'), value: 20000, suffix: '+' },
      { label: t('hero.statCountries'), value: 18, suffix: '+' },
      { label: t('hero.statExecution'), value: 45, suffix: 'ms' }
    ],
    [t]
  );

  const advantages = t('markets.advantagesPoints', { returnObjects: true }) as string[];
  const learningCategories = t('learning.categories', { returnObjects: true }) as {
    title: string;
    description: string;
  }[];
  const platformCards = t('platforms.cards', { returnObjects: true }) as {
    title: string;
    description: string;
  }[];
  const platformHighlights = t('platforms.highlights', { returnObjects: true }) as string[];
  const accountTable = t('accounts.table', { returnObjects: true }) as {
    headers: string[];
    rows: {
      name: string;
      ideal: string;
      spreads: string;
      commission: string;
      highlights: string;
    }[];
  };
  const partnershipPoints = t('partnerships.ibPoints', { returnObjects: true }) as string[];
  const sponsorshipCards = t('sponsorships.cards', { returnObjects: true }) as {
    title: string;
    description: string;
  }[];
  const journeyCards = t('journey.cards', { returnObjects: true }) as { title: string; description: string }[];
  const securityBullets = t('security.bullets', { returnObjects: true }) as string[];
  const legalItems = t('legalSection.items', { returnObjects: true }) as {
    title: string;
    description: string;
  }[];
  const awardsItems = t('awards.items', { returnObjects: true }) as string[];
  const paymentMethods = t('payments.methods', { returnObjects: true }) as string[];
  const liveQuotesContent = {
    title: t('liveQuotes.title'),
    subtitle: t('liveQuotes.subtitle'),
    cta: t('liveQuotes.cta')
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-hero-glow-light opacity-90 transition dark:bg-hero-glow-dark" aria-hidden />

        <header className="sticky top-0 z-50 border-b border-white/10 bg-white/70 backdrop-blur-xl transition dark:border-white/10 dark:bg-slate-950/80">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-10">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 via-brand-400 to-sky-500 text-white shadow-lg shadow-brand-900/40">
                <span className="text-xl font-black tracking-tight">O</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-semibold uppercase tracking-[0.2em] text-brand-500 dark:text-brand-300">
                  OnsaFX
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-300">
                  {t('hero.badge')}
                </span>
              </div>
            </div>

            <nav className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-center">
              <ul className="flex gap-3 text-sm font-semibold">
                {navStructure.map(item => (
                  <li
                    key={item.key as string}
                    onMouseEnter={() => setOpenNavKey(item.key as string)}
                    onMouseLeave={() => setOpenNavKey(prev => (prev === item.key ? null : prev))}
                    className="relative"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenNavKey(prev => (prev === item.key ? null : (item.key as string)))
                      }
                      onFocus={() => setOpenNavKey(item.key as string)}
                      onKeyDown={event => {
                        if (event.key === 'Escape') {
                          setOpenNavKey(null);
                        }
                      }}
                      className={clsx(
                        'flex items-center gap-2 rounded-full px-4 py-2 text-slate-700 transition hover:text-brand-500 dark:text-slate-200 dark:hover:text-brand-300',
                        openNavKey === item.key && 'text-brand-500 dark:text-brand-300'
                      )}
                      aria-expanded={openNavKey === item.key}
                      aria-controls={`${item.key}-menu`}
                    >
                      <item.icon className="h-5 w-5" aria-hidden />
                      <span>{t(`nav.${item.key}`)}</span>
                    </button>
                    <div
                      className={clsx(
                        'absolute left-1/2 mt-3 hidden w-72 -translate-x-1/2 rounded-3xl border border-white/10 bg-white/90 p-3 text-left shadow-xl shadow-slate-900/10 ring-1 ring-black/5 backdrop-blur-xl transition dark:bg-slate-900/90',
                        openNavKey === item.key && 'lg:block'
                      )}
                      id={`${item.key}-menu`}
                      role="menu"
                    >
                      <div className={clsx('rounded-2xl p-3 text-sm font-medium text-slate-600 dark:text-slate-200', `bg-gradient-to-br ${item.accent}`)}>
                        <span className="text-white">{t(`nav.${item.key}`)}</span>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {item.submenu.map(sub => (
                          <li key={sub.key}>
                            <a
                              href={sub.href}
                              className="group flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-brand-50 hover:text-brand-600 dark:text-slate-200 dark:hover:bg-slate-800/80 dark:hover:text-brand-200"
                              role="menuitem"
                              onClick={() => setOpenNavKey(null)}
                            >
                              <sub.icon className="h-5 w-5 text-brand-500 transition group-hover:scale-110 group-hover:text-brand-600 dark:text-brand-200" />
                              <span>{t(sub.key)}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-2 py-1 text-xs font-medium text-slate-600 shadow-inner shadow-white dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300 sm:flex">
                {languageOrder.map(code => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleLanguageChange(code)}
                    className={clsx(
                      'rounded-full px-3 py-1 transition',
                      i18n.language === code
                        ? 'bg-gradient-to-r from-brand-500 to-sky-500 text-white shadow'
                        : 'hover:bg-brand-50 dark:hover:bg-slate-800/80'
                    )}
                  >
                    {resources[code].translation.languageName}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg shadow-brand-900/30 transition hover:scale-105 dark:bg-white dark:text-slate-900"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <SunIcon className="h-5 w-5 text-brand-500" /> : <MoonIcon className="h-5 w-5" />}
              </button>

              <button
                type="button"
                onClick={() => setNavOpen(prev => !prev)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-brand-400 hover:text-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 lg:hidden"
                aria-label="Toggle navigation"
              >
                <Bars3BottomLeftIcon className="h-6 w-6" />
              </button>
            </div>
          </div>

          {navOpen && (
            <div className="border-t border-slate-200 bg-white/95 px-6 py-6 text-sm font-semibold dark:border-slate-800 dark:bg-slate-900/95 lg:hidden">
              <div className="flex flex-wrap gap-4">
                {navStructure.map(item => (
                  <div key={item.key as string} className="w-full rounded-2xl bg-gradient-to-br from-slate-100 via-white to-slate-50 p-4 shadow-sm dark:from-slate-800 dark:via-slate-900 dark:to-slate-950">
                    <div className="flex items-center gap-2 text-base text-brand-600 dark:text-brand-200">
                      <item.icon className="h-5 w-5" />
                      <span>{t(`nav.${item.key}`)}</span>
                    </div>
                    <ul className="mt-3 space-y-2 text-slate-600 dark:text-slate-200">
                      {item.submenu.map(sub => (
                        <li key={sub.key}>
                          <a href={sub.href} className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-brand-50 dark:hover:bg-slate-800/80">
                            <sub.icon className="h-5 w-5 text-brand-500 dark:text-brand-200" />
                            <span>{t(sub.key)}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {languageOrder.map(code => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleLanguageChange(code)}
                    className={clsx(
                      'rounded-full px-3 py-1 text-xs font-semibold transition',
                      i18n.language === code
                        ? 'bg-gradient-to-r from-brand-500 to-sky-500 text-white shadow'
                        : 'bg-white text-slate-600 hover:bg-brand-50 dark:bg-slate-800 dark:text-slate-200'
                    )}
                  >
                    {resources[code].translation.languageName}
                  </button>
                ))}
              </div>
            </div>
          )}
        </header>

        <main>
          <section className="relative overflow-hidden pb-24 pt-20 sm:pt-24" id="hero">
            <div className="absolute inset-0 -z-10 bg-hero-glow-light opacity-70 blur-3xl transition dark:bg-hero-glow-dark" aria-hidden />
            <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 md:flex-row md:items-center md:gap-20 lg:px-10">
              <div className="md:w-1/2">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-700 shadow-sm shadow-brand-900/20 ring-1 ring-brand-500/20 dark:bg-slate-900/80 dark:text-brand-200">
                  {t('hero.badge')}
                </span>
                <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-[0_10px_35px_rgba(15,52,150,0.5)] sm:text-5xl">
                  {t('hero.title')}
                </h1>
                <p className="mt-6 max-w-xl text-lg text-slate-100/90 dark:text-slate-100">
                  {t('hero.subtitle')}
                </p>
                <ul className="mt-8 space-y-4 text-sm text-slate-100/90">
                  {[t('hero.bulletOne'), t('hero.bulletTwo'), t('hero.bulletThree')].map(point => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-brand-600 shadow-md shadow-brand-900/30">
                        <SparklesIcon className="h-4 w-4" />
                      </span>
                      <span className="leading-relaxed text-slate-100/95">{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-wrap gap-4">
                  <a
                    href="#accounts"
                    className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-500 via-sky-500 to-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-brand-900/30 transition hover:scale-[1.02]"
                  >
                    <RocketLaunchIcon className="h-5 w-5" />
                    {t('hero.primaryCta')}
                  </a>
                  <a
                    href="#platforms"
                    className="inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/20 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/30"
                  >
                    <DevicePhoneMobileIcon className="h-5 w-5" />
                    {t('hero.secondaryCta')}
                  </a>
                </div>
                <dl className="mt-12 grid grid-cols-1 gap-8 text-white sm:grid-cols-3">
                  {heroStats.map(stat => (
                    <div key={stat.label} className="rounded-3xl border border-white/20 bg-white/10 p-4 shadow-inner shadow-white/10 backdrop-blur">
                      <dt className="text-xs font-medium uppercase tracking-wider text-white/80">{stat.label}</dt>
                      <dd className="mt-3 text-3xl font-black">
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="md:w-1/2">
                <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-white/20 shadow-2xl shadow-brand-900/40 backdrop-blur">
                  <img src={heroImage} alt="Professional traders collaborating" className="h-full w-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent p-6 text-sm text-white">
                    <p className="font-semibold uppercase tracking-[0.3em] text-brand-200">India Ready · Globally Trusted</p>
                    <p className="mt-2 text-base font-medium text-slate-100">
                      {t('markets.subtitle')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <SectionShell id="markets" className="bg-gradient-to-br from-white via-slate-50 to-brand-50/60 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
            <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
              <span className="rounded-full bg-brand-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-700 dark:bg-slate-800 dark:text-brand-200">
                {t('nav.trading')}
              </span>
              <h2 className="mt-6 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">{t('markets.title')}</h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t('markets.subtitle')}</p>
            </div>
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {[
                {
                  title: t('markets.forexTitle'),
                  description: t('markets.forexDescription'),
                  icon: GlobeAmericasIcon
                },
                {
                  title: t('markets.commoditiesTitle'),
                  description: t('markets.commoditiesDescription'),
                  icon: BoltIcon
                },
                {
                  title: t('markets.indicesTitle'),
                  description: t('markets.indicesDescription'),
                  icon: ChartBarIcon
                },
                {
                  title: t('markets.sharesTitle'),
                  description: t('markets.sharesDescription'),
                  icon: RectangleGroupIcon
                }
              ].map(card => (
                <motion.div
                  key={card.title}
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 15 }}
                  className="group relative overflow-hidden rounded-4xl border border-slate-200/70 bg-white/70 p-8 shadow-lg shadow-brand-900/10 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white via-brand-100/30 to-white opacity-0 transition group-hover:opacity-100 dark:from-slate-900 dark:via-brand-500/10 dark:to-slate-900" />
                  <card.icon className="h-10 w-10 text-brand-500 transition group-hover:scale-105 group-hover:text-brand-600 dark:text-brand-200" />
                  <h3 className="mt-6 text-2xl font-semibold text-slate-900 dark:text-white">{card.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">{card.description}</p>
                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-600 dark:text-brand-200">
                    <CursorArrowRaysIcon className="h-5 w-5" />
                    {t('nav.tradingItems.instruments')}
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-12 grid gap-6 rounded-4xl border border-slate-200/70 bg-white/80 p-10 shadow-xl shadow-brand-900/10 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex items-center gap-3 text-lg font-semibold text-brand-600 dark:text-brand-200">
                <RocketLaunchIcon className="h-6 w-6" />
                {t('markets.advantagesTitle')}
              </div>
              <ul className="grid gap-4 text-left text-slate-600 dark:text-slate-300 sm:grid-cols-2">
                {advantages.map(point => (
                  <li key={point} className="flex items-start gap-3 rounded-2xl bg-brand-50/60 p-4 text-sm leading-relaxed shadow-sm dark:bg-slate-800/50">
                    <SparklesIcon className="mt-1 h-5 w-5 text-brand-500 dark:text-brand-200" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div
              id="live-quotes"
              className="mt-8 flex flex-col items-center gap-4 rounded-4xl border border-brand-200/70 bg-gradient-to-br from-brand-500/90 via-brand-600/80 to-slate-900/80 p-10 text-center shadow-2xl shadow-brand-900/30 dark:border-brand-400/40"
            >
              <div className="inline-flex items-center gap-3 rounded-full bg-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                <ChartBarIcon className="h-4 w-4" />
                {liveQuotesContent.title}
              </div>
              <p className="max-w-3xl text-base text-brand-50/90">{liveQuotesContent.subtitle}</p>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-brand-900/40 transition hover:scale-[1.02]"
              >
                <DevicePhoneMobileIcon className="h-5 w-5" />
                {liveQuotesContent.cta}
              </a>
            </div>
          </SectionShell>

          <SectionShell id="about" className="bg-transparent">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <span className="rounded-full bg-brand-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-700 dark:bg-slate-800 dark:text-brand-200">
                  {t('trust.title')}
                </span>
                <h2 className="mt-6 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">{t('trust.title')}</h2>
                <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t('trust.subtitle')}</p>
                <dl className="mt-10 grid gap-6 sm:grid-cols-2">
                  {[
                    { icon: GlobeAmericasIcon, label: t('trust.clients'), value: 20000, suffix: '+' },
                    { icon: BanknotesIcon, label: t('trust.deposits'), value: 12000000, suffix: ' INR' },
                    { icon: ShieldCheckIcon, label: t('trust.uptime'), value: 99.98, suffix: '%' },
                    { icon: HeartIcon, label: t('trust.protection'), value: 1, suffix: 'M USD' }
                  ].map(stat => (
                    <div
                      key={stat.label}
                      className="flex items-start gap-4 rounded-3xl border border-slate-200/80 bg-white/70 p-5 shadow-lg shadow-brand-900/10 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70"
                    >
                      <stat.icon className="h-10 w-10 text-brand-500 dark:text-brand-200" />
                      <div>
                        <dd className="text-2xl font-bold text-slate-900 dark:text-white">
                          <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.value < 100 ? 2 : 0} />
                        </dd>
                        <dt className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">{stat.label}</dt>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="relative overflow-hidden rounded-4xl border border-slate-200/80 bg-gradient-to-br from-brand-500 via-brand-700 to-slate-900 p-10 shadow-2xl shadow-brand-900/30 dark:border-slate-700">
                <div className="space-y-6 text-white">
                  <h3 className="text-2xl font-semibold tracking-tight">Regulation. Reputation. Reliability.</h3>
                  <p className="text-sm leading-relaxed text-brand-50/90">
                    We are licensed by the Financial Sector Conduct Authority (FSCA) of South Africa and maintain segregated
                    client funds at Tier-1 banks. Insurance up to USD 1 million safeguards eligible clients, while our risk
                    desk monitors leverage and execution 24/5.
                  </p>
                  <div className="rounded-3xl bg-white/15 p-6 shadow-inner shadow-brand-900/20">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-100">FSCA Licence</p>
                    <p className="mt-3 text-3xl font-bold">50988</p>
                    <p className="mt-2 text-sm text-brand-50/80">
                      Registered as Onsa Capital (Pty) Ltd · South Africa · Reg. No. 2018/552632/07
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SectionShell>

          <SectionShell id="learning" className="bg-gradient-to-br from-brand-50/80 via-white to-slate-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
            <div className="mx-auto max-w-4xl text-center">
              <span className="rounded-full bg-brand-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-700 dark:bg-slate-800 dark:text-brand-200">
                {t('nav.learning')}
              </span>
              <h2 className="mt-6 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">{t('learning.title')}</h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t('learning.subtitle')}</p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {learningCategories.map(category => (
                <motion.div
                  key={category.title}
                  whileHover={{ y: -8 }}
                  className="rounded-4xl border border-slate-200/70 bg-white/80 p-8 text-left shadow-lg shadow-brand-900/10 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 via-sky-500 to-brand-600 text-white shadow-lg shadow-brand-900/20">
                    <SparklesIcon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">{category.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{category.description}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-12 flex justify-center">
              <a
                href="#learning"
                className="inline-flex items-center gap-3 rounded-full border border-brand-500 bg-white px-6 py-3 text-sm font-semibold text-brand-600 shadow-md shadow-brand-900/10 transition hover:bg-brand-50 dark:bg-slate-900 dark:text-brand-200"
              >
                <SparklesIcon className="h-5 w-5" />
                {t('learning.cta')}
              </a>
            </div>
          </SectionShell>

          <SectionShell id="platforms" className="bg-gradient-to-br from-white via-slate-50 to-brand-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
            <div className="mx-auto max-w-4xl text-center">
              <span className="rounded-full bg-brand-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-700 dark:bg-slate-800 dark:text-brand-200">
                {t('nav.platforms')}
              </span>
              <h2 className="mt-6 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">{t('platforms.title')}</h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t('platforms.subtitle')}</p>
            </div>
            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {platformCards.map(card => (
                <motion.div
                  key={card.title}
                  whileHover={{ y: -8 }}
                  className="rounded-4xl border border-slate-200/70 bg-white/80 p-8 text-left shadow-lg shadow-brand-900/10 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 via-sky-500 to-brand-600 text-white shadow-lg shadow-brand-900/20">
                    <DevicePhoneMobileIcon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{card.description}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-12 grid gap-4 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-3">
              {platformHighlights.map(highlight => (
                <div
                  key={highlight}
                  className="flex items-start gap-3 rounded-3xl border border-slate-200/70 bg-white/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <SparklesIcon className="mt-1 h-5 w-5 text-brand-500 dark:text-brand-200" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </SectionShell>

          <SectionShell id="accounts" className="bg-transparent">
            <div className="rounded-4xl border border-slate-200/80 bg-white/80 p-10 shadow-xl shadow-brand-900/10 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
              <div className="mx-auto max-w-4xl text-center">
                <span className="rounded-full bg-brand-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-700 dark:bg-slate-800 dark:text-brand-200">
                  {t('nav.accounts')}
                </span>
                <h2 className="mt-6 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">{t('accounts.title')}</h2>
                <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t('accounts.subtitle')}</p>
              </div>
              <div className="mt-10 overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-600 dark:divide-slate-700 dark:text-slate-200">
                  <thead className="bg-gradient-to-r from-brand-500 via-sky-500 to-brand-600 text-left text-xs uppercase tracking-wider text-white">
                    <tr>
                      {accountTable.headers.map(header => (
                        <th key={header} scope="col" className="px-6 py-4 font-semibold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100/70 dark:divide-slate-800">
                    {accountTable.rows.map(row => (
                      <tr key={row.name} className="backdrop-blur">
                        <td className="px-6 py-4 text-base font-semibold text-slate-900 dark:text-white">{row.name}</td>
                        <td className="px-6 py-4">{row.ideal}</td>
                        <td className="px-6 py-4">{row.spreads}</td>
                        <td className="px-6 py-4">{row.commission}</td>
                        <td className="px-6 py-4 text-sm">{row.highlights}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-10 grid gap-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300 md:grid-cols-3">
                <div id="islamic-account" className="rounded-3xl border border-brand-200 bg-brand-50/70 p-6 shadow-sm dark:border-brand-400/40 dark:bg-slate-800/60">
                  <h3 className="text-lg font-semibold text-brand-700 dark:text-brand-200">{t('accounts.islamicTitle')}</h3>
                  <p className="mt-3">{t('accounts.islamicDescription')}</p>
                </div>
                <div id="demo-account" className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800/60">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{t('accounts.demoTitle')}</h3>
                  <p className="mt-3">{t('accounts.demoDescription')}</p>
                </div>
                <div id="funding" className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800/60">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{t('accounts.fundingTitle')}</h3>
                  <p className="mt-3">{t('accounts.fundingDescription')}</p>
                </div>
              </div>
            </div>
          </SectionShell>

          <SectionShell id="partnerships" className="bg-gradient-to-br from-brand-500 via-brand-700 to-slate-900 text-white">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-100">
                  {t('nav.partnerships')}
                </span>
                <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">{t('partnerships.title')}</h2>
                <p className="mt-4 text-lg text-brand-100/80">{t('partnerships.subtitle')}</p>
                <ul className="mt-8 space-y-4 text-brand-100">
                  {partnershipPoints.map(point => (
                    <li key={point} className="flex items-start gap-3 rounded-3xl bg-white/10 p-4 text-sm leading-relaxed">
                      <UserGroupIcon className="mt-1 h-5 w-5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-slate-900 shadow-lg shadow-brand-900/30 transition hover:scale-[1.02]"
                  >
                    <ChatBubbleLeftEllipsisIcon className="h-5 w-5" />
                    {t('finalCta.secondary')}
                  </a>
                  <a
                    href="#learning"
                    className="inline-flex items-center gap-3 rounded-full border border-white/60 bg-transparent px-6 py-3 text-white transition hover:bg-white/10"
                  >
                    <SparklesIcon className="h-5 w-5" />
                    {t('learning.cta')}
                  </a>
                </div>
              </div>
              <div className="rounded-4xl border border-white/20 bg-white/10 p-8 shadow-2xl shadow-brand-900/40 backdrop-blur">
                <h3 className="text-xl font-semibold">{t('partnerships.africaTitle')}</h3>
                <p className="mt-3 text-sm text-brand-50/80">{t('partnerships.africaDescription')}</p>
                <div className="mt-6 grid gap-6 text-sm">
                  <div className="flex items-center gap-3 rounded-3xl bg-white/10 p-4">
                    <GlobeAmericasIcon className="h-5 w-5" />
                    <span>Community football clinics · Getafe CF activations · Onsa Africa Cup</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-3xl bg-white/10 p-4">
                    <HeartIcon className="h-5 w-5" />
                    <span>CSR partnerships in Johannesburg, Mumbai, Nairobi</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-3xl bg-white/10 p-4">
                    <SparklesIcon className="h-5 w-5" />
                    <span>Exclusive partner webinars and marketing masterminds</span>
                  </div>
                </div>
              </div>
            </div>
          </SectionShell>

          <SectionShell id="sponsorships" className="bg-gradient-to-br from-white via-slate-50 to-brand-50/60 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
            <div className="mx-auto max-w-4xl text-center">
              <span className="rounded-full bg-brand-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-700 dark:bg-slate-800 dark:text-brand-200">
                {t('nav.companyItems.sponsorships')}
              </span>
              <h2 className="mt-6 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">{t('sponsorships.title')}</h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t('sponsorships.subtitle')}</p>
            </div>
            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {sponsorshipCards.map(card => (
                <motion.div
                  key={card.title}
                  whileHover={{ y: -6 }}
                  className="rounded-4xl border border-slate-200/70 bg-white/80 p-8 text-left shadow-lg shadow-brand-900/10 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <HeartIcon className="h-8 w-8 text-brand-500 dark:text-brand-200" />
                  <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{card.description}</p>
                </motion.div>
              ))}
            </div>
          </SectionShell>

          <SectionShell id="journey" className="bg-transparent">
            <div className="mx-auto max-w-3xl text-center">
              <span className="rounded-full bg-brand-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-700 dark:bg-slate-800 dark:text-brand-200">
                {t('journey.title')}
              </span>
              <h2 className="mt-6 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">{t('journey.title')}</h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {journeyCards.map(card => (
                <motion.div
                  key={card.title}
                  whileHover={{ y: -6 }}
                  className="rounded-4xl border border-slate-200 bg-white/70 p-8 shadow-lg shadow-brand-900/10 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{card.title}</h3>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{card.description}</p>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition hover:text-brand-700 dark:text-brand-200"
                  >
                    {t('finalCta.secondary')} →
                  </a>
                </motion.div>
              ))}
            </div>
          </SectionShell>

          <SectionShell id="security" className="bg-gradient-to-br from-brand-600 via-brand-700 to-slate-900 text-white">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-100">
                  {t('nav.companyItems.funds')}
                </span>
                <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">{t('security.title')}</h2>
                <p className="mt-4 text-lg text-brand-100/80">{t('security.subtitle')}</p>
                <ul className="mt-8 space-y-4 text-sm text-brand-50">
                  {securityBullets.map(point => (
                    <li key={point} className="flex items-start gap-3 rounded-3xl bg-white/10 p-4 leading-relaxed">
                      <ShieldCheckIcon className="mt-1 h-5 w-5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-6 rounded-4xl border border-white/20 bg-white/10 p-8 shadow-2xl shadow-brand-900/40 backdrop-blur">
                <div className="flex items-center gap-3 rounded-3xl bg-white/10 p-4">
                  <LockClosedIcon className="h-6 w-6" />
                  <div>
                    <p className="text-sm font-semibold">Segregated Accounts</p>
                    <p className="text-xs text-brand-100/70">Held with First National Bank · Daily reconciliation</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-3xl bg-white/10 p-4">
                  <ShieldCheckIcon className="h-6 w-6" />
                  <div>
                    <p className="text-sm font-semibold">Insurance Coverage</p>
                    <p className="text-xs text-brand-100/70">Civil liability up to USD 1,000,000</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-3xl bg-white/10 p-4">
                  <ChatBubbleLeftEllipsisIcon className="h-6 w-6" />
                  <div>
                    <p className="text-sm font-semibold">24/5 Support</p>
                    <p className="text-xs text-brand-100/70">Hindi · English · Arabic · Vietnamese · Thai</p>
                  </div>
                </div>
              </div>
            </div>
          </SectionShell>

          <SectionShell id="legal" className="bg-transparent">
            <div className="rounded-4xl border border-slate-200/70 bg-white/80 p-10 shadow-xl shadow-brand-900/10 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
              <div className="mx-auto max-w-4xl text-center">
                <span className="rounded-full bg-brand-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-700 dark:bg-slate-800 dark:text-brand-200">
                  {t('nav.legal')}
                </span>
                <h2 className="mt-6 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">{t('legalSection.title')}</h2>
                <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t('legalSection.subtitle')}</p>
              </div>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {legalItems.map(item => (
                  <div
                    key={item.title}
                    className="flex flex-col gap-3 rounded-3xl border border-slate-200/70 bg-white/80 p-6 text-left shadow-sm dark:border-slate-700 dark:bg-slate-900/70"
                  >
                    <ShieldCheckIcon className="h-6 w-6 text-brand-500 dark:text-brand-200" />
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex justify-center">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-500 via-sky-500 to-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-900/20 transition hover:scale-[1.02]"
                >
                  <DocumentCheckIcon className="h-5 w-5" />
                  {t('legalSection.cta')}
                </a>
              </div>
            </div>
          </SectionShell>

          <SectionShell id="awards" className="bg-gradient-to-br from-white via-slate-50 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
            <div className="mx-auto max-w-4xl text-center">
              <span className="rounded-full bg-brand-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-700 dark:bg-slate-800 dark:text-brand-200">
                {t('nav.companyItems.awards')}
              </span>
              <h2 className="mt-6 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">{t('awards.title')}</h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t('awards.subtitle')}</p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {awardsItems.map(item => (
                <div
                  key={item}
                  className="rounded-4xl border border-slate-200/70 bg-white/80 p-8 text-center shadow-lg shadow-brand-900/10 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <StarIcon className="mx-auto h-10 w-10 text-brand-500 dark:text-brand-200" />
                  <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">{item}</p>
                </div>
              ))}
            </div>
          </SectionShell>

          <SectionShell id="payments" className="bg-transparent">
            <div className="rounded-4xl border border-slate-200/80 bg-white/80 p-10 shadow-xl shadow-brand-900/10 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
              <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                <div>
                  <span className="rounded-full bg-brand-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-700 dark:bg-slate-800 dark:text-brand-200">
                    {t('payments.title')}
                  </span>
                  <h2 className="mt-6 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">{t('payments.title')}</h2>
                  <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t('payments.subtitle')}</p>
                  <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">{t('payments.processing')}</p>
                </div>
                <div className="grid gap-4 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-2">
                  {paymentMethods.map(method => (
                    <div
                      key={method}
                      className="flex items-center gap-3 rounded-3xl border border-slate-200/70 bg-white/80 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800/60"
                    >
                      <WalletIcon className="h-5 w-5 text-brand-500 dark:text-brand-200" />
                      <span>{method}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionShell>

          <SectionShell id="final-cta" className="bg-gradient-to-br from-brand-500 via-brand-600 to-slate-900 text-white">
            <div className="mx-auto max-w-4xl text-center">
              <span className="rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand-100">
                {t('finalCta.title')}
              </span>
              <h2 className="mt-6 text-3xl font-bold sm:text-4xl">{t('finalCta.title')}</h2>
              <p className="mt-4 text-lg text-brand-100/80">{t('finalCta.subtitle')}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-brand-900/30 transition hover:scale-[1.02]"
                >
                  <RocketLaunchIcon className="h-5 w-5" />
                  {t('finalCta.primary')}
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <ChatBubbleLeftEllipsisIcon className="h-5 w-5" />
                  {t('finalCta.secondary')}
                </a>
              </div>
            </div>
          </SectionShell>
        </main>

        <footer id="contact" className="border-t border-white/10 bg-slate-950/90 py-12 text-sm text-slate-300">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <div>
              <p className="text-base font-semibold text-white">OnsaFX</p>
              <p className="mt-2 max-w-lg text-slate-400">
                {t('footer.disclaimer')}
              </p>
              <p className="mt-4 text-xs text-slate-500">
                {t('footer.rights', { year: new Date().getFullYear() })}
              </p>
            </div>
            <div className="grid gap-4 text-xs text-slate-400 sm:grid-cols-2">
              <div>
                <p className="font-semibold uppercase tracking-[0.3em] text-slate-200">Support</p>
                <p className="mt-2">support@onsafx.com</p>
                <p className="mt-1">+27 87 250 0011 · +91 86550 07007</p>
                <p className="mt-1">24x5 Multilingual Desk</p>
              </div>
              <div>
                <p className="font-semibold uppercase tracking-[0.3em] text-slate-200">Offices</p>
                <p className="mt-2">Johannesburg · Dubai · Mumbai</p>
                <p className="mt-1">FSCA · SEBI liaison · Getafe CF</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
