import { LOCALES, LOCALE_META, localizePath } from '../i18n/config';
import { getLocalizedCollection } from '../i18n/content';

const staticRoutes = ['/', '/blogs/', '/collections/', '/publications/', '/slides/', '/workshops/'];

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export async function GET({ site }: { site: URL }) {
  const [blogs, collections, publications, workshops] = await Promise.all([
    getLocalizedCollection('blogs', 'en'),
    getLocalizedCollection('collections', 'en'),
    getLocalizedCollection('publications', 'en'),
    getLocalizedCollection('workshops', 'en')
  ]);

  const localizedBaseEntries: { path: string; lastmod?: Date }[] = [
    ...staticRoutes.map((path) => ({ path })),
    ...blogs.map((item) => ({ path: `/blogs/${item.slug}/`, lastmod: item.data.pubDate })),
    ...collections.map((item) => ({ path: `/collections/${item.slug}/`, lastmod: item.data.pubDate })),
    ...workshops.map((item) => ({ path: `/workshops/${item.slug}/`, lastmod: item.data.pubDate }))
  ];

  const singleLocaleEntries: { path: string; lastmod?: Date }[] = [
    { path: '/about/' },
    ...publications.map((item) => ({
      path: `/publications/${item.slug}/`,
      lastmod: item.data.pubDate
    }))
  ];

  const urls: string[] = [];

  for (const { path, lastmod } of localizedBaseEntries) {
    const alternates = [
      ...LOCALES.map((locale) => ({
        hreflang: LOCALE_META[locale].hreflang,
        href: escapeXml(new URL(localizePath(path, locale), site).toString())
      })),
      {
        hreflang: 'x-default',
        href: escapeXml(new URL(localizePath(path, 'en'), site).toString())
      }
    ];
    const alternateTags = alternates
      .map((alt) => `\n    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`)
      .join('');
    const lastmodTag = lastmod ? `\n    <lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>` : '';

    for (const locale of LOCALES) {
      const loc = escapeXml(new URL(localizePath(path, locale), site).toString());
      urls.push(`  <url>\n    <loc>${loc}</loc>${lastmodTag}${alternateTags}\n  </url>`);
    }
  }

  for (const { path, lastmod } of singleLocaleEntries) {
    const loc = escapeXml(new URL(path, site).toString());
    const lastmodTag = lastmod ? `\n    <lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>` : '';
    urls.push(`  <url>\n    <loc>${loc}</loc>${lastmodTag}\n  </url>`);
  }

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
    {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8'
      }
    }
  );
}
