import { sameAs, siteDescription, siteName, siteShortName } from '../config';

export function organizationId(site: URL | undefined): string {
  return new URL('/#organization', site).href;
}

export function websiteId(site: URL | undefined): string {
  return new URL('/#website', site).href;
}

function alternateName(site: URL | undefined): string[] {
  return [siteShortName, site?.host ?? 'ai-model-review-hub.pages.dev'];
}

export function organizationJsonLd(site: URL | undefined) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId(site),
    name: siteName,
    alternateName: alternateName(site),
    url: new URL('/', site).href,
    description: siteDescription,
    sameAs: [...sameAs],
  };
}

export function websiteJsonLd(site: URL | undefined) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId(site),
    name: siteName,
    alternateName: alternateName(site),
    url: new URL('/', site).href,
    description: siteDescription,
    publisher: { '@id': organizationId(site) },
    sameAs: [...sameAs],
  };
}
