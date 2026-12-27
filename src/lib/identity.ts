import { sameAs, siteDescription, siteName, siteShortName } from '../config';

export function organizationId(site: URL | undefined): string {
  return new URL('/#organization', site).href;
}

export function websiteId(site: URL | undefined): string {
  return new URL('/#website', site).href;
}

export function personId(site: URL | undefined): string {
  return new URL('/#ivan', site).href;
}

function alternateName(site: URL | undefined): string[] {
  return [siteShortName, site?.host ?? 'ai.helmhubtools.com'];
}

export function personJsonLd(site: URL | undefined) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId(site),
    name: 'Ivan',
    url: new URL('/about/', site).href,
  };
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
    email: 'hello@helmhubtools.com',
    founder: { '@id': personId(site) },
    publisher: { '@id': personId(site) },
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

export function breadcrumbJsonLd(
  site: URL | undefined,
  items: Array<{ name: string; path: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, site).href,
    })),
  };
}

export function faqJsonLd(questions: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
