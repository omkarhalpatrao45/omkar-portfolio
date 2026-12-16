import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const sections = [
  { label: 'About', id: 'about' }, { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' }, { label: 'Journey', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

export function Navigation() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [activeId, setActiveId] = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    if (!isHome || !('IntersectionObserver' in window)) return;
    const observers: IntersectionObserver[] = [];
    for (const section of sections) {
      const element = document.getElementById(section.id);
      if (!element) continue;
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) setActiveId(section.id);
      }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
      observer.observe(element);
      observers.push(observer);
    }
    return () => observers.forEach((observer) => observer.disconnect());
  }, [isHome, location.pathname]);

  const sectionHref = (id: string) => isHome ? `#${id}` : `/#${id}`;
  return <>
    <Link className="brand-mark" to="/" aria-label="Omkar Halpatrao home">OH<span>.</span></Link>
    <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
      {menuOpen ? <X size={20} /> : <Menu size={20} />}
    </button>
    <nav className={`primary-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
      {sections.map((section) => <a key={section.id} className={isHome && activeId === section.id ? 'nav-link is-active' : 'nav-link'} href={sectionHref(section.id)} aria-current={isHome && activeId === section.id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{section.label}</a>)}
    </nav>
  </>;
}
