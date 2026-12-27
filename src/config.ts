/**
 * Site settings.
 * The public site address lives in astro.config.ts. It is used for the sitemap,
 * canonical links, and Open Graph tags.
 */

export const siteName = 'AI Model & Tool Review Hub';
export const siteShortName = 'Review Hub';

export const tagline =
  'Practical AI model comparisons, sourced API cost math, and everyday workflow notes.';

export const siteDescription =
  'Practical AI model comparisons, free-tier limits, and transparent API cost math for freelancers and small teams.';

/** Gumroad profile. Used for the Starter Pack checkout and as a second contact path. */
export const gumroadProfileUrl = 'https://mokrooussov.gumroad.com';

/** Public contact address for corrections, privacy questions, and citation notes. */
export const contactEmail = 'hello@helmhubtools.com';

/** Front door for the family of sites. Helm Hub already lists this site. */
export const helmHubUrl = 'https://helmhubtools.com/';

/**
 * Identity links for structured data.
 * Gumroad is the publisher profile already used on this site.
 * Helm Hub is the family site that already lists this project.
 * Do not add social or directory URLs that are not already published for this site.
 */
export const sameAs = [helmHubUrl, gumroadProfileUrl] as const;

/** Other family sites. Anchor text is the description used on each site's own homepage. */
export const familySites = [
  { href: helmHubUrl, label: 'Helm Hub, the front door for these free sites' },
  { href: 'https://data.helmhubtools.com/', label: 'DataHelm, free browser data tools and scraping guides' },
  {
    href: 'https://utility.helmhubtools.com/',
    label: 'UtilityHelm, free browser tools for DNS, SEO, and everyday developer work',
  },
  { href: 'https://status.helmhubtools.com/', label: 'StatusHelm, free website checks and hosting guides' },
  { href: 'https://record.helmhubtools.com/', label: 'RecordHelm, an email and DNS tools directory' },
  {
    href: 'https://index.helmhubtools.com/',
    label: 'IndexHelm, an AI software directory checked against official pages',
  },
  {
    href: 'https://async.helmhubtools.com/',
    label: 'PrivateAsync, a directory of privacy-focused and async team tools',
  },
] as const;

/** Starter Pack checkout on Gumroad. */
export const gumroadUrl = 'https://mokrooussov.gumroad.com/l/onkodbc';

/** Shown on the Starter Pack page and the home page. */
export const packPrice = '$2.99 USD';

export const packName = 'Starter Pack';

/**
 * Domains that are commercial or affiliate links.
 * Links to these sites are marked rel="sponsored" automatically.
 */
export const affiliateHosts: string[] = ['gumroad.com'];

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/guides/', label: 'Guides' },
  { href: '/api-pricing/', label: 'API Costs' },
  { href: '/free-tiers/', label: 'Free Tiers' },
  { href: '/capabilities/', label: 'Capabilities' },
  { href: '/data/', label: 'Data' },
  { href: '/pack/', label: 'Starter Pack' },
  { href: '/about/', label: 'About' },
] as const;

export const footerExplore = [
  { href: '/guides/', label: 'Guides & Comparisons' },
  { href: '/api-pricing/', label: 'API Cost Table' },
  { href: '/free-tiers/', label: 'Free Tiers' },
  { href: '/capabilities/', label: 'Capabilities' },
  { href: '/data/', label: 'Downloadable data' },
  { href: '/pack/', label: 'Starter Pack' },
  { href: '/contact/', label: 'Contact' },
] as const;

export const footerTrust = [
  { href: '/about/', label: 'About' },
  { href: '/methodology/', label: 'Methodology' },
  { href: '/affiliate-disclosure/', label: 'Affiliate Disclosure' },
  { href: '/privacy/', label: 'Privacy' },
] as const;
