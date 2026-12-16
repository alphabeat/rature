import { index, prefix, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('about', 'routes/about.tsx'),
  route('privacy-policy', 'routes/privacy-policy.tsx'),
  route('legal-notice', 'routes/legal-notice.tsx'),
  route('caviarder-pdf', 'routes/tool.tsx', { id: 'caviarder-pdf' }),
  route('anonymiser-decision-de-justice', 'routes/tool.tsx', { id: 'anonymiser-decision-de-justice' }),
  route('occulter-donnees-tiers', 'routes/tool.tsx', { id: 'occulter-donnees-tiers' }),
  route('guides', 'routes/guides.tsx'),
  route('guides/:slug', 'routes/guide.tsx'),
  ...prefix('en', [
    index('routes/home.tsx', { id: 'en/home' }),
    route('about', 'routes/about.tsx', { id: 'en/about' }),
    route('privacy-policy', 'routes/privacy-policy.tsx', { id: 'en/privacy-policy' }),
    route('legal-notice', 'routes/legal-notice.tsx', { id: 'en/legal-notice' }),
    route('redact-pdf', 'routes/tool.tsx', { id: 'en/redact-pdf' }),
    route('anonymize-court-decision', 'routes/tool.tsx', { id: 'en/anonymize-court-decision' }),
    route('redact-third-party-data', 'routes/tool.tsx', { id: 'en/redact-third-party-data' }),
    route('guides', 'routes/guides.tsx', { id: 'en/guides' }),
    route('guides/:slug', 'routes/guide.tsx', { id: 'en/guide' }),
  ]),
  route('settings', 'routes/settings.tsx'),
  route('processing', 'routes/processing.tsx'),
  route('document', 'routes/document.tsx', [
    route('edition', 'routes/document.edition.tsx'),
    route('image-edition', 'routes/document.image-edition.tsx'),
    route('preview', 'routes/document.preview.tsx'),
  ]),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
