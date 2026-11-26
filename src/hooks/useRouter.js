import { createContext, useContext } from 'react';

export const RouterContext = createContext(null);

export function normalizePath(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    return {
      pathname: '/',
      hash: '',
      navigate: (to) => {
        if (typeof window !== 'undefined') window.location.assign(to);
      },
    };
  }
  return ctx;
}
