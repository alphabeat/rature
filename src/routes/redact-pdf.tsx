import type { MetaArgs } from 'react-router';

import { pageMeta } from '@/lib/seo.ts';
import { RedactPdfPage } from '@/pages/RedactPdfPage.tsx';

export const meta = ({ location }: MetaArgs) => pageMeta(location.pathname);

export default RedactPdfPage;
