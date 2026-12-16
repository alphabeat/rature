import { Link } from "react-router";
import { useTranslation } from "react-i18next";

import { LanguageSwitcher } from "@/components/LanguageSwitcher.tsx";
import { useLocalizedPath } from "@/hooks/useLocalizedPath.ts";
import { AUTHOR_LINKEDIN_URL, AUTHOR_NAME } from "@/lib/author.ts";

export function Footer() {
  const { t } = useTranslation();
  const localize = useLocalizedPath();

  return (
    <footer className="relative border-t border-border-theme py-8 bg-surface/30 backdrop-blur-md z-20">
      <div className="absolute -top-16 left-0 right-0 h-16 pointer-events-none" />
      <div className="mx-auto max-w-300 px-6 flex flex-wrap items-center justify-center gap-3">
        <p className="text-sm text-fg/70">
          © {new Date().getFullYear()}{' '}
          <a
            href={AUTHOR_LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-fg/70 hover:text-fg transition-colors"
          >
            {AUTHOR_NAME}
          </a>
        </p>
        <p className="text-sm text-fg/80">•</p>
        <a
          href="https://github.com/alphabeat/rature"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-fg/70 hover:text-fg transition-colors"
        >
          {t('footer.source')}
        </a>
        <p className="text-sm text-fg/80">•</p>
        <nav className="flex items-center gap-3">
          <Link
            to={localize('/caviarder-pdf')}
            className="text-sm text-fg/70 hover:text-fg transition-colors"
          >
            {t('footer.redact')}
          </Link>
          <p className="text-sm text-fg/80">•</p>
          <Link
            to={localize('/anonymiser-decision-de-justice')}
            className="text-sm text-fg/70 hover:text-fg transition-colors"
          >
            {t('footer.courtDecision')}
          </Link>
          <p className="text-sm text-fg/80">•</p>
          <Link
            to={localize('/occulter-donnees-tiers')}
            className="text-sm text-fg/70 hover:text-fg transition-colors"
          >
            {t('footer.thirdPartyData')}
          </Link>
          <p className="text-sm text-fg/80">•</p>
          <Link
            to={localize('/guides')}
            className="text-sm text-fg/70 hover:text-fg transition-colors"
          >
            {t('guides.nav')}
          </Link>
          <p className="text-sm text-fg/80">•</p>
          <Link
            to={localize('/privacy-policy')}
            className="text-sm text-fg/70 hover:text-fg transition-colors"
          >
            {t('footer.privacy')}
          </Link>
          <p className="text-sm text-fg/80">•</p>
          <Link
            to={localize('/legal-notice')}
            className="text-sm text-fg/70 hover:text-fg transition-colors"
          >
            {t('footer.legal')}
          </Link>
          <p className="text-sm text-fg/80">•</p>
          {/* Moved out of the top nav: the page is noindex and only useful once a model is cached. */}
          <Link
            to="/settings"
            className="text-sm text-fg/70 hover:text-fg transition-colors"
          >
            {t('nav.settings')}
          </Link>
        </nav>
        <p className="text-sm text-fg/80">•</p>
        <LanguageSwitcher />
      </div>
    </footer>
  );
}
