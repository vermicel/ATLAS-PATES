import { useEffect } from 'react';
import { siteConfig } from '../config/site';
import type { Language } from '../types';

interface DocumentSeoOptions {
  title: string;
  description: string;
  language: Language;
  canonicalPath?: string;
  structuredData?: Record<string, unknown> | null;
}

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(selector: string, rel: string, href: string, hreflang?: string) {
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useDocumentSeo({
  title,
  description,
  language,
  canonicalPath,
  structuredData,
}: DocumentSeoOptions) {
  useEffect(() => {
    document.title = title;
    document.documentElement.lang = language;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta(
      'meta[property="og:locale"]',
      'property',
      'og:locale',
      language === 'fr' ? 'fr_FR' : 'en_US'
    );
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const origin = siteConfig.siteUrl || window.location.origin;
    const path = canonicalPath ?? window.location.pathname;
    const canonicalUrl = `${origin.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;

    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertLink('link[rel="canonical"]', 'canonical', canonicalUrl);
    upsertLink('link[rel="alternate"][hreflang="fr"]', 'alternate', canonicalUrl, 'fr');
    upsertLink('link[rel="alternate"][hreflang="en"]', 'alternate', canonicalUrl, 'en');
    upsertLink('link[rel="alternate"][hreflang="x-default"]', 'alternate', canonicalUrl, 'x-default');

    const dynamicLdId = 'ld-page-dynamic';
    const existing = document.getElementById(dynamicLdId);
    if (structuredData) {
      const script = existing ?? document.createElement('script');
      script.id = dynamicLdId;
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(structuredData);
      if (!existing) {
        document.head.appendChild(script);
      }
    } else if (existing) {
      existing.remove();
    }
  }, [title, description, language, canonicalPath, structuredData]);
}
