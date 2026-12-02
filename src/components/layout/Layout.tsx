import { Suspense, useLayoutEffect } from 'react';
import { Outlet, useLocation, useMatch, useSearchParams } from 'react-router';
import { useLanguage } from '../../hooks/useLanguage';
import LandingNavigation, { LandingFooter } from '../landing/LandingNavigation';

function RouteScroll() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    let id = hash.slice(1);
    try { id = decodeURIComponent(id); } catch { /* Leave a malformed hash literal. */ }
    const anchor = id && document.getElementById(id);
    if (anchor) {
      anchor.scrollIntoView({ behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  const { t, lang } = useLanguage();
  const historyRoute = useMatch('/learn/history-ai');
  const [params] = useSearchParams();
  const presenting = historyRoute?.pathname.split('/').filter(Boolean).at(-1) === 'history-ai' && params.get('presentation') === 'true';

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-green-500 focus:text-black focus:font-bold focus:px-4 focus:py-2 focus:rounded-xl focus:border-2 focus:border-black"
      >
        {t('skipToContent')}
      </a>
      {!presenting && <LandingNavigation />}
      <main id="main" tabIndex={-1} className="scroll-mt-20 outline-none">
        <Suspense fallback={<p role="status" className="px-6 py-24 text-center text-slate-300">{lang === 'es' ? 'Cargando el espacio de aprendizaje…' : 'Loading the learning space…'}</p>}>
          <Outlet />
          <RouteScroll />
        </Suspense>
      </main>
      {!presenting && <LandingFooter />}
    </>
  );
}
