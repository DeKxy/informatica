import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { useLanguage } from '../../hooks/useLanguage';
import { landingCopy } from '../../content/landing';

export default function LandingNavigation() {
  const { lang, setLang, t } = useLanguage();
  const c = landingCopy[lang];
  const { pathname } = useLocation();
  const section = pathname.split('/')[1];
  const navVariant = section === '' ? 'landing-nav-home' : section === 'learn' || section === 'practice' ? 'landing-nav-study' : '';
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeMenu = () => {
    if (open) toggle.current?.focus({ preventScroll: true });
    setOpen(false);
  };
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    const desktop = window.matchMedia('(min-width: 761px)');
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener('keydown', escape);
    desktop.addEventListener('change', closeOnDesktop);
    return () => { document.removeEventListener('keydown', escape); desktop.removeEventListener('change', closeOnDesktop); };
  }, [open]);
  const languages = <div className="landing-language" role="group" aria-label={t('langSwitch')}>
    {(['es','en'] as const).map(code => <button key={code} type="button" aria-pressed={lang === code} onClick={() => setLang(code)}>{code.toUpperCase()}</button>)}
  </div>;
  const links = <>
    <NavLink to="/learn" onClick={closeMenu}>{c.learn}</NavLink>
    <NavLink to="/practice" onClick={closeMenu}>{c.practice}</NavLink>
    <NavLink to="/about" onClick={closeMenu}>{c.about}</NavLink>
  </>;
  return <header className={`landing-nav ${navVariant}`.trim()}>
    <nav aria-label={t('navMain')} className="landing-nav-inner">
      <Link className="landing-brand" to="/" onClick={closeMenu}><span className="landing-brand-symbol" aria-hidden="true">↗</span>TECH ACADEMY</Link>
      <div className="landing-nav-links">{links}{languages}</div>
      <button ref={toggle} type="button" className="landing-menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="landing-mobile-nav">{c.menu}<span aria-hidden="true">{open ? '−' : '+'}</span></button>
    </nav>
    {open && <nav id="landing-mobile-nav" aria-label={c.menu} className="landing-mobile-menu">{links}{languages}</nav>}
  </header>;
}

export function LandingFooter() {
  const { lang } = useLanguage();
  const c = landingCopy[lang];
  const { pathname } = useLocation();
  return <footer className={`landing-footer landing-micro${pathname === '/' ? ' landing-footer-home' : ''}`}><span>© 2026 TECH ACADEMY</span><div><Link to="/learn">{c.learn}</Link><Link to="/practice">{c.practice}</Link></div></footer>;
}
