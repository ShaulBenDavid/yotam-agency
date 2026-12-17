/**
 * Where a website visitor came from, so a contact-form email can say whether
 * the lead clicked a Google ad. The visitor is never asked and sees nothing.
 *
 * The answer lives in memory only (no cookie, no browser storage): it survives
 * moving between pages of the site and is gone when the tab closes. The click
 * id itself is never stored or sent, only the kind of source.
 */
export type LeadSourceKind =
  | 'google_ads'
  | 'facebook_ads'
  | 'facebook'
  | 'google_search'
  | 'other_search'
  | 'other_site'
  | 'direct'
  | 'unknown';

export interface LeadSource {
  kind: LeadSourceKind;
  /** Hostname, for "other_site" only. */
  site?: string;
}

const labels: Record<LeadSourceKind, string> = {
  google_ads: 'מודעה בגוגל',
  facebook_ads: 'מודעה בפייסבוק / אינסטגרם',
  facebook: 'פייסבוק / אינסטגרם',
  google_search: 'חיפוש רגיל בגוגל',
  other_search: 'חיפוש רגיל (לא גוגל)',
  other_site: 'אתר אחר',
  direct: 'כניסה ישירה (הקלדת כתובת, קישור בהודעה וכדומה)',
  unknown: 'לא ידוע',
};

const googleAdParams = ['gclid', 'gbraid', 'wbraid', 'gad_source'];
const paidMediums = /^(cpc|ppc|paid|paid[-_ ]?social|ads?)$/i;
const metaNames = /^(fb|ig|facebook|instagram|meta)$/i;
const metaHosts = /(^|\.)(facebook\.com|instagram\.com|fb\.com)$/;
const googleHosts = /^(www\.)?google\.(com|co|[a-z]{2})(\.[a-z]{2})?$/;
const googleSearchApp = 'android-app://com.google.android.googlequicksearchbox';
const otherSearchHosts =
  /(^|\.)(bing\.com|duckduckgo\.com|search\.yahoo\.com|ecosia\.org|search\.brave\.com)$/;
const hostname = /^[a-z0-9.-]{3,80}$/;

const hostOf = (url: string): string => {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return '';
  }
};

export const detectLeadSource = (
  pageUrl: string,
  referrer: string
): LeadSource => {
  const page = new URL(pageUrl);
  const { searchParams: params } = page;
  const utmSource = params.get('utm_source') ?? '';
  const isPaid = paidMediums.test(params.get('utm_medium') ?? '');
  const host = hostOf(referrer);

  if (
    googleAdParams.some((name) => params.get(name)) ||
    (/^google$/i.test(utmSource) && isPaid)
  ) {
    return { kind: 'google_ads' };
  }
  if (metaNames.test(utmSource) && isPaid) {
    return { kind: 'facebook_ads' };
  }
  // Facebook adds fbclid to ads and to ordinary posts alike.
  if (
    params.get('fbclid') ||
    metaNames.test(utmSource) ||
    metaHosts.test(host)
  ) {
    return { kind: 'facebook' };
  }
  if (googleHosts.test(host) || referrer.startsWith(googleSearchApp)) {
    return { kind: 'google_search' };
  }
  if (otherSearchHosts.test(host)) {
    return { kind: 'other_search' };
  }
  if (!referrer) {
    return { kind: 'direct' };
  }
  // Arrived from the site itself (a full page reload): the origin is lost.
  if (
    !host ||
    host.replace(/^www\./, '') === page.hostname.replace(/^www\./, '')
  ) {
    return { kind: 'unknown' };
  }
  return { kind: 'other_site', site: host };
};

let current: LeadSource | undefined;

/** Remembers the first page's source; later calls change nothing. */
export const captureLeadSource = (): void => {
  if (current || typeof window === 'undefined') {
    return;
  }
  try {
    current = detectLeadSource(window.location.href, document.referrer);
  } catch {
    current = { kind: 'unknown' };
  }
};

export const getLeadSource = (): LeadSource => current ?? { kind: 'unknown' };

/** Text for the lead email. Accepts untrusted request data. */
export const leadSourceLabel = (source: unknown): string => {
  const { kind, site } = (source ?? {}) as { kind?: unknown; site?: unknown };
  if (typeof kind !== 'string' || !Object.hasOwn(labels, kind)) {
    return labels.unknown;
  }
  const label = labels[kind as LeadSourceKind];
  return kind === 'other_site' &&
    typeof site === 'string' &&
    hostname.test(site)
    ? `${label} (${site})`
    : label;
};
