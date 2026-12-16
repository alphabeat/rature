import { COURT_DECISION } from '@/content/courtDecision.ts';
import { REDACT_PDF } from '@/content/redactPdf.ts';
import { THIRD_PARTY_DATA } from '@/content/thirdPartyData.ts';
import type { Lang, ToolPath } from '@/lib/publicPages.ts';

// Copy of a tool page (drop zone first, then why, steps, vocabulary and FAQ), both languages side by
// side. The same strings feed the page and its JSON-LD (FAQPage). Inline markup as in guides:
// `[label](/path)`, path in the page's language.
export interface ToolPageCopy {
  title: string;
  description: string;
  breadcrumb: string;
  heading: string;
  subheading: string;
  lead: string;
  why: { title: string; paragraphs: string[]; link?: string };
  steps: { title: string; items: { title: string; text: string }[] };
  words?: { title: string; items: { term: string; text: string }[]; conclusion: string };
  faq: { title: string; items: { q: string; a: string }[] };
}

export const TOOL_PAGES: Record<ToolPath, Record<Lang, ToolPageCopy>> = {
  '/caviarder-pdf': REDACT_PDF,
  '/anonymiser-decision-de-justice': COURT_DECISION,
  '/occulter-donnees-tiers': THIRD_PARTY_DATA,
};
