import { useLocation, type MetaArgs } from 'react-router';

import { isToolPath, publicPage } from '@/lib/publicPages.ts';
import { pageMeta } from '@/lib/seo.ts';
import { ToolPage } from '@/pages/ToolPage.tsx';

// Shared by every tool page route, French and English: the URL says which page it is.
export const meta = ({ location }: MetaArgs) => pageMeta(location.pathname);

export default function Tool() {
  const { pathname } = useLocation();
  const path = publicPage(pathname)?.path;

  return path && isToolPath(path) ? <ToolPage path={path} /> : null;
}
