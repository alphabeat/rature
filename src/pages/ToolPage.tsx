import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Inline, Steps } from '@/components/guides/GuideBlocks.tsx';
import { ClosingCta } from '@/components/home/ClosingCta.tsx';
import { DropZone } from '@/components/home/DropZone.tsx';
import { Footer } from '@/components/home/Footer.tsx';
import { HomeSection } from '@/components/home/HomeSection.tsx';
import { MobileSendLink } from '@/components/home/MobileSendLink.tsx';
import { Navbar } from '@/components/Navbar.tsx';
import { TOOL_PAGES } from '@/content/toolPage.ts';
import { useDropZoneHandlers } from '@/hooks/useDropZoneHandlers.ts';
import type { ToolPath } from '@/lib/publicPages.ts';

// Tool page (`/caviarder-pdf` and the use-case pages): the drop zone comes first, then why the page's
// problem needs a real redaction, the 3 steps, the optional vocabulary and an FAQ.
export function ToolPage({ path }: { path: ToolPath }) {
  const { i18n } = useTranslation();
  const copy = TOOL_PAGES[path][i18n.language === 'en' ? 'en' : 'fr'];
  const { handleFileSelected, handleSampleSelected } = useDropZoneHandlers();

  return (
    <div className="home-page flex flex-col min-h-full">
      <Navbar />

      <section className="mx-auto w-full max-w-6xl px-6 pt-32 pb-16 tall:pt-40 tall:pb-24 grid gap-12 items-center lg:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-6">
          <h1 className="rise-in text-4xl sm:text-5xl lg:text-[56px] leading-[1.05] font-semibold tracking-[-0.02em] lg:tracking-[-0.03em]">
            <span className="block text-fg">{copy.heading}</span>{' '}
            <span className="block text-teal-700 dark:text-teal-300">{copy.subheading}</span>
          </h1>
          <p className="rise-in max-w-xl text-lg leading-8 text-fg-muted" style={{ animationDelay: '60ms' }}>
            {copy.lead}
          </p>
        </div>

        <div className="w-full max-w-xl bg-card md:hidden">
          <MobileSendLink />
        </div>

        <div
          className="rise-in hidden md:block w-full max-w-xl lg:w-md bg-card shadow-[0_8px_24px_rgba(13,148,136,0.08)] dark:shadow-none"
          style={{ animationDelay: '60ms' }}
        >
          <DropZone onFileSelect={handleFileSelected} onSampleSelect={handleSampleSelected} />
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-6 pt-20 pb-24 flex flex-col gap-24">
        <HomeSection id="why" title={copy.why.title}>
          <div className="max-w-2xl flex flex-col gap-4 text-base leading-7 text-fg-muted">
            {copy.why.paragraphs.map(text => <p key={text}>{text}</p>)}
            {copy.why.link && <p><Inline text={copy.why.link} /></p>}
          </div>
        </HomeSection>

        <HomeSection id="steps" title={copy.steps.title}>
          <div className="max-w-2xl text-fg-muted">
            <Steps steps={copy.steps.items} />
          </div>
        </HomeSection>

        {copy.words && (
          <HomeSection id="words" title={copy.words.title}>
            <div className="max-w-2xl flex flex-col gap-4 text-base leading-7 text-fg-muted">
              <dl className="flex flex-col gap-3">
                {copy.words.items.map(item => (
                  <div key={item.term}>
                    <dt className="inline font-semibold text-fg">{item.term}</dt> : <dd className="inline">{item.text}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-fg">{copy.words.conclusion}</p>
            </div>
          </HomeSection>
        )}

        {/* Native <details>, as on the home page: every answer is in the prerendered HTML. */}
        <HomeSection id="faq" title={copy.faq.title}>
          <div className="w-full flex flex-col border-t border-border-theme">
            {copy.faq.items.map(({ q, a }) => (
              <details key={q} className="group border-b border-border-theme">
                <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-base font-medium text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                  <h3>{q}</h3>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.5}
                    className="shrink-0 text-fg-muted group-hover:text-fg transition-[color,transform] duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-6 pr-10 text-sm leading-6 text-fg-muted">{a}</p>
              </details>
            ))}
          </div>
        </HomeSection>

        <ClosingCta onSampleSelect={handleSampleSelected} />
      </div>

      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}
