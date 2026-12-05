import { publicSocial } from './PublicRouteManifest';
// Build-only document composition; every rendered text/attribute is escaped.
export type PublicDocument = {
  title: string; description: string; path: string; indexable: boolean; markup: string;
};
const escape = (value: string) => value.replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]!));
export function publicDocument(template: string, page: PublicDocument) {
  if (template.split('<div id="root"></div>').length !== 2 || template.split('</head>').length !== 2) {
    throw new Error('Unexpected Vite document shape');
  }
  const canonical = page.indexable ? 'https://cornertech.ae' + page.path : '';
  const meta = [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}">`,
    `<meta name="robots" content="${page.indexable ? 'index, follow' : 'noindex, nofollow'}">`,
    `<meta property="og:title" content="${escape(page.title)}">`,
    `<meta property="og:description" content="${escape(page.description)}">`,
    `<meta name="twitter:title" content="${escape(page.title)}">`,
    `<meta name="twitter:description" content="${escape(page.description)}">`,
    ...Object.entries(publicSocial).map(([key,value])=>`<meta ${key.startsWith('og:')?'property':'name'}="${key}" content="${escape(value)}">`),
    ...(canonical ? [`<link rel="canonical" href="${escape(canonical)}">`, `<meta property="og:url" content="${escape(canonical)}">`] : []),
  ].join('\n    ');
  const pageTemplate = page.path === '/' ? template
    : template.replace(/^[\t ]*<meta name="google-site-verification"[^>]*>\r?\n/gm, '');
  return pageTemplate.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta\b[^>]*(?:name|property)=["'](?:description|robots|og:[\w:]+|twitter:[\w:]+)["'][^>]*>/gi, '')
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, '')
    .replace('</head>', meta + '\n  </head>')
    .replace('<head>', /^\/(products|ai-infrastructure|research|company)\/?$/.test(page.path)
      ? '<head><script src="/editorial/r5/theme-early.js"></script>' : '<head>')
    .replace('<div id="root"></div>', '<div id="root">' + page.markup + '</div>');
}
