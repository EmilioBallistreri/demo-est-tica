import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

interface RouterContextValue {
  pathname: string;
  search: string;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePathname(raw: string): string {
  if (!raw || raw === '/') return '/';
  return raw.replace(/\/+$/, '') || '/';
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locationState, setLocationState] = useState(() => ({
    pathname: normalizePathname(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
  }));

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: normalizePathname(window.location.pathname),
        search: window.location.search,
        hash: window.location.hash,
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to.startsWith('#')) {
      const target = document.getElementById(to.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    let url: URL;
    try {
      url = new URL(to, window.location.origin);
    } catch {
      return;
    }

    const nextPathname = normalizePathname(url.pathname);
    const nextSearch = url.search;
    const nextHash = url.hash;

    const fullPath = `${nextPathname}${nextSearch}${nextHash}`;
    if (
      nextPathname !== normalizePathname(window.location.pathname) ||
      nextSearch !== window.location.search ||
      nextHash !== window.location.hash
    ) {
      window.history.pushState({}, '', fullPath);
    }

    setLocationState({
      pathname: nextPathname,
      search: nextSearch,
      hash: nextHash,
    });

    if (nextHash) {
      window.setTimeout(() => {
        const el = document.getElementById(nextHash.slice(1));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const value = useMemo(
    () => ({
      ...locationState,
      navigate,
    }),
    [locationState, navigate]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
};

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export const Link: React.FC<LinkProps> = ({ to, onClick, target, ...rest }) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      target === '_blank' ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      to.startsWith('http://') ||
      to.startsWith('https://') ||
      to.startsWith('mailto:') ||
      to.startsWith('tel:')
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return <a href={to} target={target} onClick={handleClick} {...rest} />;
};
