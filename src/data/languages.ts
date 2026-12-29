export type ActiveLocale = 'en' | 'bn' | 'hi';

export interface ScheduledLanguage {
  code: string;
  hreflang: string;
  nameEnglish: string;
  nativeName: string;
  script: string;
  dir: 'ltr' | 'rtl';
  status: 'live' | 'planned';
  notes: string;
}

export const ACTIVE_LOCALES: readonly ActiveLocale[] = ['en', 'bn', 'hi'] as const;

export const LANGUAGE_REGISTRY: ScheduledLanguage[] = [
  { code: 'en', hreflang: 'en-IN', nameEnglish: 'English (Primary)', nativeName: 'English', script: 'Latin', dir: 'ltr', status: 'live', notes: 'Authoritative source text and legal terminology.' },
  { code: 'as', hreflang: 'as-IN', nameEnglish: 'Assamese', nativeName: 'অসমীয়া', script: 'Bengali-Assamese', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'bn', hreflang: 'bn-IN', nameEnglish: 'Bengali', nativeName: 'বাংলা', script: 'Bengali', dir: 'ltr', status: 'live', notes: 'Localized portal, service summaries, FAQs, and enquiry form (English legal terms retained).' },
  { code: 'brx', hreflang: 'brx-IN', nameEnglish: 'Bodo', nativeName: 'बड़ो', script: 'Devanagari', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'doi', hreflang: 'doi-IN', nameEnglish: 'Dogri', nativeName: 'डोगरी', script: 'Devanagari', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'gu', hreflang: 'gu-IN', nameEnglish: 'Gujarati', nativeName: 'ગુજરાતી', script: 'Gujarati', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'hi', hreflang: 'hi-IN', nameEnglish: 'Hindi', nativeName: 'हिन्दी', script: 'Devanagari', dir: 'ltr', status: 'live', notes: 'Localized portal, service summaries, FAQs, and enquiry form (English legal terms retained).' },
  { code: 'kn', hreflang: 'kn-IN', nameEnglish: 'Kannada', nativeName: 'ಕನ್ನಡ', script: 'Kannada', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'ks', hreflang: 'ks-IN', nameEnglish: 'Kashmiri', nativeName: 'کٲشُر', script: 'Perso-Arabic', dir: 'rtl', status: 'planned', notes: 'Scheduled language (RTL) — awaiting legal-review translation.' },
  { code: 'kok', hreflang: 'kok-IN', nameEnglish: 'Konkani', nativeName: 'कोंकणी', script: 'Devanagari', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'mai', hreflang: 'mai-IN', nameEnglish: 'Maithili', nativeName: 'मैथिली', script: 'Devanagari', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'ml', hreflang: 'ml-IN', nameEnglish: 'Malayalam', nativeName: 'മലയാളം', script: 'Malayalam', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'mni', hreflang: 'mni-IN', nameEnglish: 'Manipuri (Meitei)', nativeName: 'মৈতৈলোন্', script: 'Bengali / Meetei Mayek', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'mr', hreflang: 'mr-IN', nameEnglish: 'Marathi', nativeName: 'मराठी', script: 'Devanagari', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'ne', hreflang: 'ne-IN', nameEnglish: 'Nepali', nativeName: 'नेपाली', script: 'Devanagari', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'or', hreflang: 'or-IN', nameEnglish: 'Odia', nativeName: 'ଓଡ଼ିଆ', script: 'Odia', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'pa', hreflang: 'pa-IN', nameEnglish: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', script: 'Gurmukhi', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'sa', hreflang: 'sa-IN', nameEnglish: 'Sanskrit', nativeName: 'संस्कृतम्', script: 'Devanagari', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'sat', hreflang: 'sat-IN', nameEnglish: 'Santali', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ', script: 'Ol Chiki', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'sd', hreflang: 'sd-IN', nameEnglish: 'Sindhi', nativeName: 'سنڌي', script: 'Perso-Arabic / Devanagari', dir: 'rtl', status: 'planned', notes: 'Scheduled language (RTL) — awaiting legal-review translation.' },
  { code: 'ta', hreflang: 'ta-IN', nameEnglish: 'Tamil', nativeName: 'தமிழ்', script: 'Tamil', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'te', hreflang: 'te-IN', nameEnglish: 'Telugu', nativeName: 'తెలుగు', script: 'Telugu', dir: 'ltr', status: 'planned', notes: 'Scheduled language — awaiting legal-review translation.' },
  { code: 'ur', hreflang: 'ur-IN', nameEnglish: 'Urdu', nativeName: 'اردو', script: 'Perso-Arabic', dir: 'rtl', status: 'planned', notes: 'Scheduled language (RTL) — awaiting legal-review translation.' },
];

export const LIVE_LANGUAGES = LANGUAGE_REGISTRY.filter((l) => l.status === 'live');
export const PLANNED_LANGUAGES = LANGUAGE_REGISTRY.filter((l) => l.status === 'planned');

export function isActiveLocale(code: string): code is ActiveLocale {
  return code === 'en' || code === 'bn' || code === 'hi';
}

export function getLanguageMeta(code: string): ScheduledLanguage {
  return LANGUAGE_REGISTRY.find((l) => l.code === code) ?? LANGUAGE_REGISTRY[0];
}

/**
 * Splits a URL path such as '/bn/services' -> { lang: 'bn', basePath: '/services' }.
 * Defaults to English ('en') when no active locale prefix is present.
 */
export function parseLocalizedPath(pathname: string): { lang: ActiveLocale; basePath: string } {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  const match = clean.match(/^\/(bn|hi)(\/.*)?$/);
  if (match) {
    const lang = match[1] as ActiveLocale;
    const rest = match[2] ? match[2].replace(/\/+$/, '') || '/' : '/';
    return { lang, basePath: rest };
  }
  return { lang: 'en', basePath: clean };
}

/**
 * Builds a canonical language-specific path for routes that have localized hubs.
 */
export function buildLocalizedPath(basePath: string, lang: ActiveLocale): string {
  const clean = (basePath || '/').replace(/\/+$/, '') || '/';
  if (lang === 'en') return clean;
  if (clean === '/') return `/${lang}`;
  return `/${lang}${clean}`;
}

export const LOCALIZED_CORE_PATHS = ['/', '/services', '/contact', '/faqs'] as const;
