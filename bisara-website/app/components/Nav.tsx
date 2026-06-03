'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icons } from './Icons';
import { useScrolled, useTheme } from './hooks';
import content from '@/content.json';

interface NavProps {
  overHero?: boolean;
}

export default function Nav({ overHero = false }: NavProps) {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();

  const frosted = scrolled || !overHero;
  const light = overHero && !scrolled;

  const navClasses = `nav${frosted ? ' scrolled' : ''}${light ? ' over-hero' : ''}`;

  return (
    <>
      <nav className={navClasses}>
        <div className="nav-inner">
          <Link href={content.nav.homeHref} className="brand" aria-label="Bisara and Co. Advocates — home">
            Bisara<span className="amp">&</span>Co.<small>Advocates</small>
          </Link>
          <div className="nav-links">
            {content.nav.items.map((n) => (
              <Link
                key={n.id}
                href={n.href}
                className={pathname.startsWith(n.href) ? 'is-active' : ''}
              >
                {n.label}
              </Link>
            ))}
          </div>
          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle colour theme">
              {theme === 'dark' ? Icons.sun : Icons.moon}
            </button>
            <Link href="/contact/" className="btn btn-primary nav-cta">
              {content.nav.ctaButton}
            </Link>
            <button className="burger" onClick={() => setOpen((o) => !o)} aria-label="Menu">
              {open ? Icons.close : Icons.menu}
            </button>
          </div>
        </div>
      </nav>
      <div className={`m-menu${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
        <div className="m-menu-panel glass" onClick={(e) => e.stopPropagation()}>
          {content.nav.items.map((n) => (
            <Link
              key={n.id}
              href={n.href}
              className={pathname.startsWith(n.href) ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/contact/" className="btn btn-primary" style={{ marginTop: 8 }}>
            {content.nav.ctaButton}
          </Link>
        </div>
      </div>
    </>
  );
}
