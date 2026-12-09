'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Img from './Img';
import { NAV } from '@/data';

// Contact is reached through the Enquire button, so it is not repeated as a nav link.
const HEADER_NAV = NAV.filter((n) => n.href !== '/contact');

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header${compact ? ' is-compact' : ''}`}>
      <div className="wrap header-row">
        <Link href="/" prefetch={false} className="brand" aria-label="Yin Yoga Therapy Training, home">
          <span className="brand-tab" aria-hidden="true">
            <Img name="logo-stacked" alt="" sizes="120px" priority className="brand-full" />
            <Img name="logo-mark" alt="" sizes="64px" priority className="brand-mark" />
          </span>
        </Link>
        <nav className="main-nav" aria-label="Main">
          {HEADER_NAV.map((n) => (
            <Link key={n.href} href={n.href} prefetch={false} aria-current={path === n.href ? 'page' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" prefetch={false} className="btn btn-coral header-cta" aria-current={path === '/contact' ? 'page' : undefined}>Enquire</Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="menu-lines" aria-hidden="true"><span /><span /></span>
        </button>
      </div>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          <Link href="/" prefetch={false}>Home</Link>
          {HEADER_NAV.map((n) => (
            <Link key={n.href} href={n.href} prefetch={false}>{n.label}</Link>
          ))}
        </nav>
        <Link href="/contact" prefetch={false} className="btn btn-maroon">Enquire about a training</Link>
      </div>
    </header>
  );
}
