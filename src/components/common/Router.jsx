import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RouterContext, normalizePath, useRouter } from '../../hooks/useRouter';

const baseUrl = import.meta.env.BASE_URL;

function getRoutePath(pathname) {
  if (baseUrl === '/') return normalizePath(pathname);

  const basePath = normalizePath(baseUrl);
  if (pathname === basePath || pathname === `${basePath}/`) return '/';
  if (pathname.startsWith(`${basePath}/`)) {
    return normalizePath(pathname.slice(basePath.length));
  }
  return normalizePath(pathname);
}

function getPublicPath(pathname) {
  return baseUrl === '/' ? pathname : `${baseUrl}${pathname.slice(1)}`;
}

function parseDestination(to, currentPathname) {
  if (!to) return { pathname: '/', hash: '' };
  if (to.startsWith('#')) {
    return { pathname: normalizePath(currentPathname), hash: to };
  }
  const hashIndex = to.indexOf('#');
  if (hashIndex === -1) {
    return { pathname: normalizePath(to), hash: '' };
  }
  const rawPath = to.slice(0, hashIndex);
  const hash = to.slice(hashIndex);
  return { pathname: normalizePath(rawPath || '/'), hash };
}

export function RouterProvider({ children }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: typeof window !== 'undefined' ? getRoutePath(window.location.pathname) : '/',
    hash: typeof window !== 'undefined' ? window.location.hash : '',
    navTick: 0,
  }));
  const prevPathRef = useRef(locationState.pathname);

  useEffect(() => {
    const onPopState = () => {
      setLocationState((prev) => ({
        pathname: getRoutePath(window.location.pathname),
        hash: window.location.hash,
        navTick: prev.navTick + 1,
      }));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to) => {
    const currentPath = getRoutePath(window.location.pathname);
    const { pathname, hash } = parseDestination(to, currentPath);
    const nextUrl = `${getPublicPath(pathname)}${hash}`;
    const currentUrl = `${window.location.pathname}${window.location.hash}`;

    if (nextUrl !== currentUrl) {
      window.history.pushState(null, '', nextUrl);
    }

    setLocationState((prev) => ({
      pathname,
      hash,
      navTick: prev.navTick + 1,
    }));
  }, []);

  useEffect(() => {
    const { pathname, hash } = locationState;
    const routeChanged = prevPathRef.current !== pathname;
    prevPathRef.current = pathname;

    if (pathname === '/about') {
      document.title = 'About Us — Horizon · CT';
    } else if (pathname === '/speakers') {
      document.title = 'Our Speakers — Horizon · CT';
    } else if (pathname === '/topics') {
      document.title = 'Topics & Programmes — Horizon · CT';
    } else if (pathname === '/contact') {
      document.title = 'Contact Us — Horizon · CT';
    } else {
      document.title = 'Horizon · CT — Consulting & Training';
    }

    if (hash) {
      const targetId = hash.slice(1);
      const frameId = requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      });
      return () => cancelAnimationFrame(frameId);
    }

    if (routeChanged) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (locationState.navTick > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return undefined;
  }, [locationState]);

  const value = useMemo(
    () => ({
      pathname: locationState.pathname,
      hash: locationState.hash,
      navigate,
    }),
    [locationState.pathname, locationState.hash, navigate],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function Link({ href = '/', onClick, target, children, ...rest }) {
  const { navigate } = useRouter();
  const isInternal = href.startsWith('/') || href.startsWith('#');

  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (
      !isInternal ||
      target === '_blank' ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <a
      href={
        !isInternal || baseUrl === '/'
          ? href
          : href.startsWith('#')
            ? `${window.location.pathname}${href}`
            : getPublicPath(href)
      }
      target={target}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </a>
  );
}
