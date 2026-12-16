import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Github } from 'lucide-react';
import { profile } from '../data/profile';
import { Navigation } from '../components/navigation/Navigation';

export function AppLayout() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  return (
    <div className={`app-shell ${isHome ? 'home-shell' : ''}`}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header"><div className="nav-container"><Navigation /></div></header>
      <main id="main-content" className="main-content"><Outlet /></main>
      <HashSectionScroller />
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} {profile.displayName}</p>
        <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" /> GitHub</a>
      </footer>
    </div>
  );
}

function HashSectionScroller() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (pathname !== '/' || !hash) return;
    const targetId = decodeURIComponent(hash.slice(1));
    let attempts = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView?.({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        window.clearInterval(timer);
      } else if (++attempts > 100) window.clearInterval(timer);
    }, 30);
    return () => window.clearInterval(timer);
  }, [pathname, hash]);
  return null;
}

export function LegacyPortfolioRedirect({ section }: { section: string }) {
  return <Navigate to={`/#${section}`} replace />;
}
