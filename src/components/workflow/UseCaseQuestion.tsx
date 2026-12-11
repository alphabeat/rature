import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { track } from '@/lib/analytics.ts';
import { markUseCaseAnswered, USE_CASES, type UseCase } from '@/lib/useCase.ts';

interface UseCaseQuestionProps {
  onAnswer: () => void
}

// Asked after a download until answered once: tells which jobs Rature is used for, without an email.
export function UseCaseQuestion({ onAnswer }: UseCaseQuestionProps) {
  const { t } = useTranslation();

  useEffect(() => {
    track('use-case-shown');
  }, []);

  const answer = (use: UseCase) => () => {
    track('use-case-answered', { use });
    markUseCaseAnswered();
    onAnswer();
  };

  return (
    <div className="w-full rounded-xl border border-border-theme bg-surface-subtle px-5 py-4 mt-2 text-left">
      <p className="text-sm font-semibold text-fg">{t('useCase.question')}</p>
      <p className="text-xs text-fg-muted mt-0.5">{t('useCase.hint')}</p>
      <div className="flex flex-wrap gap-2 mt-3">
        {USE_CASES.map(use => (
          <button
            key={use}
            type="button"
            onClick={answer(use)}
            className="px-3 py-2 rounded-lg border border-border-theme bg-card text-sm text-fg hover:border-accent/60 hover:text-accent transition-colors cursor-pointer"
          >
            {t(`useCase.options.${use}`)}
          </button>
        ))}
      </div>
    </div>
  );
}
