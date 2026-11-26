import { useEffect, useRef, useState } from 'react';
import Enso from './common/Enso';
import { Link } from './common/Router';
import { navigation, site } from '../data/content';
import { useActiveSection } from '../hooks/useReveal';
import { useRouter } from '../hooks/useRouter';
import { useScrollProgress } from '../hooks/useScrollProgress';

const homeSectionIds = navigation.filter((item) => item.sectionId).map((item) => item.sectionId);

export function Logo({ onClick }) {
  const logoRef = useRef(null);
  const initialRef = useRef(null);
  const tailRef = useRef(null);
  const charRefs = useRef([]);
  const suffixRef = useRef(null);
  const descRef = useRef(null);

  const initial = site.logoText.slice(0, 1);
  const tailChars = Array.from(site.logoText.slice(1));

  useEffect(() => {
    let active = true;

    const measure = () => {
      if (!active) return;
      const logoEl = logoRef.current;
      const initialEl = initialRef.current;
      const tailEl = tailRef.current;
      const suffixEl = suffixRef.current;
      const descEl = descRef.current;
      if (!logoEl || !initialEl || !tailEl || !suffixEl || !descEl) return;

      logoEl.classList.add('logo--measuring');
      try {
        const hRect = initialEl.getBoundingClientRect();
        const tailRect = tailEl.getBoundingClientRect();
        const suffixRect = suffixEl.getBoundingClientRect();
        const descRect = descEl.getBoundingClientRect();

        logoEl.style.setProperty('--tail-w', `${Math.ceil(tailRect.width) + 2}px`);
        logoEl.style.setProperty('--suffix-w', `${Math.ceil(suffixRect.width) + 2}px`);
        logoEl.style.setProperty('--desc-h', `${Math.ceil(descRect.height) + 2}px`);

        charRefs.current.forEach((charEl, i) => {
          if (!charEl) return;
          const cRect = charEl.getBoundingClientRect();
          const pull = Math.max(0, cRect.left - hRect.right + cRect.width * 0.35);
          logoEl.style.setProperty(`--c${i}-pull`, `${pull.toFixed(1)}px`);
        });
      } finally {
        logoEl.classList.remove('logo--measuring');
      }
    };

    measure();
    if (document.fonts?.ready) {
      document.fonts.ready.then(measure);
    }

    window.addEventListener('resize', measure, { passive: true });
    return () => {
      active = false;
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <Link ref={logoRef} href="/" className="logo" onClick={onClick} aria-label={`${site.name} — home`}>
      <span className="logo__emblem" aria-hidden="true">
        <Enso className="logo__mark" strokeScale={1.05} variant="closed" />
      </span>
      <span className="logo__text">
        <span className="logo__name">
          <span className="logo__word">
            <span ref={initialRef} className="logo__initial">
              {initial}
            </span>
            <span ref={tailRef} className="logo__tail" aria-hidden="true">
              {tailChars.map((ch, idx) => (
                <span
                  key={`${ch}-${idx}`}
                  ref={(el) => {
                    charRefs.current[idx] = el;
                  }}
                  className={`logo__char logo__char--${idx}`}
                >
                  {ch}
                </span>
              ))}
            </span>
          </span>
          <span ref={suffixRef} className="logo__suffix" aria-hidden="true">
            <span className="logo__dot">·</span>
            {site.logoSuffix}
          </span>
        </span>
        <span ref={descRef} className="logo__descriptor" aria-hidden="true">
          {site.descriptor}
        </span>
      </span>
    </Link>
  );
}

export default function Navbar({ onBookClick, onDarkHero = false }) {
  const [open, setOpen] = useState(false);
  const [scrolledPastTop, setScrolledPastTop] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 72 : false,
  );
  const headerRef = useRef(null);
  const { pathname } = useRouter();
  const active = useActiveSection(homeSectionIds);
  const { isCompact, isMobileNav } = useScrollProgress({ targetRef: headerRef });

  useEffect(() => {
    if (!onDarkHero) return undefined;
    const onScroll = () => setScrolledPastTop(window.scrollY > 72);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [onDarkHero]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  const handleBook = () => {
    close();
    onBookClick?.();
  };

  const isItemActive = (item) => {
    if (pathname !== '/') return item.page === pathname;
    return Boolean(item.sectionId && active === item.sectionId);
  };

  const useDarkBar = onDarkHero && !scrolledPastTop && !open;
  const useFrostedBar = onDarkHero && scrolledPastTop && !open;
  const showBurger = isMobileNav || isCompact || open;
  const navInteractive = !isMobileNav && !isCompact && !open;

  return (
    <>
      <header
        ref={headerRef}
        className={`navbar ${isCompact ? 'navbar--compact' : ''} ${open ? 'navbar--open' : ''} ${useDarkBar ? 'navbar--on-dark' : ''} ${useFrostedBar ? 'navbar--frosted' : ''}`}
      >
        <div className="navbar__inner container">
          <Logo onClick={close} />

          <div className="navbar__right">
            <nav className="navbar__nav" aria-label="Primary" aria-hidden={!navInteractive}>
              <ul className="navbar__links">
                {navigation.map((item) => {
                  const isCurrent = isItemActive(item);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`navbar__link ${isCurrent ? 'is-active' : ''}`}
                        aria-current={isCurrent ? 'page' : undefined}
                        tabIndex={navInteractive ? 0 : -1}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <button
                type="button"
                className={`btn ${useDarkBar ? 'btn--light' : 'btn--dark'} btn--sm navbar__cta`}
                onClick={handleBook}
                tabIndex={navInteractive ? 0 : -1}
              >
                Book a Talk
              </button>
            </nav>

            <button
              type="button"
              className="navbar__toggle"
              aria-expanded={open}
              aria-controls="site-nav-drawer"
              aria-hidden={!showBurger}
              tabIndex={showBurger ? 0 : -1}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="burger-lines" aria-hidden="true">
                <span className="burger-lines__bar" />
                <span className="burger-lines__bar" />
                <span className="burger-lines__bar" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div id="site-nav-drawer" className={`nav-drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="nav-drawer__backdrop" onClick={close} aria-hidden="true" />
        <aside className="nav-drawer__panel texture" aria-label="Site navigation">
          <div className="nav-drawer__body">
            <ul className="nav-drawer__links">
              {navigation.map((item, i) => {
                const isCurrent = isItemActive(item);
                return (
                  <li key={item.href} style={{ '--i': i }}>
                    <Link
                      href={item.href}
                      onClick={close}
                      className={isCurrent ? 'is-active' : ''}
                      tabIndex={open ? 0 : -1}
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              className="btn btn--dark nav-drawer__cta"
              onClick={handleBook}
              tabIndex={open ? 0 : -1}
            >
              Book a Talk
            </button>
          </div>

          <div className="nav-drawer__footer">
            <p className="nav-drawer__descriptor">{site.descriptor}</p>
            <a href={`mailto:${site.email}`} className="nav-drawer__email" tabIndex={open ? 0 : -1}>
              {site.email}
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
