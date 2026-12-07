import type { APIRoute } from 'astro';
import { attractionPath, nearbyPlaces } from '../data/nearby';
import { buildAlternates, languagesList } from '../i18n/ui';

const routes = ['', attractionPath('tonyukuk'), ...nearbyPlaces.map(({ slug }) => attractionPath(slug))];

export const GET: APIRoute = () => {
  const entries = routes.flatMap((route) => {
    const alternates = buildAlternates(route);
    const suffix = route ? '/' : '';
    const links = [...languagesList, 'xDefault'].map((lang) =>
      `    <xhtml:link rel="alternate" hreflang="${lang === 'xDefault' ? 'x-default' : lang}" href="${alternates[lang]}${suffix}" />`,
    ).join('\n');

    return languagesList.map((lang) => `  <url>
    <loc>${alternates[lang]}${suffix}</loc>
${links}
  </url>`);
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
