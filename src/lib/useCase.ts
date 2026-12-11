// One-tap question after a download: what the document is for. The answer goes to Umami as an
// event, never with document content. Only an "answered" flag is stored, in this browser, so the
// question is asked until the user answers it once.
export const USE_CASES = ['litigation', 'access-request', 'hr', 'ai', 'other'] as const;
export type UseCase = (typeof USE_CASES)[number];

const ANSWERED_KEY = 'rature-use-case-answered';

export function hasAnsweredUseCase(): boolean {
  try {
    return localStorage.getItem(ANSWERED_KEY) === '1';
  } catch {
    // storage blocked: never ask rather than ask on every download
    return true;
  }
}

export function markUseCaseAnswered(): void {
  try {
    localStorage.setItem(ANSWERED_KEY, '1');
  } catch {
    // storage blocked: nothing to remember
  }
}
