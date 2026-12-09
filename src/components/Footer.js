'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import Img from './Img';
import { CONTACT, NAV } from '@/data';
import { IconFacebook, IconInstagram, IconYoutube, IconWhatsapp } from './Icons';

export default function Footer() {
  const ref = useRef(null);

  // Measure the real footer height for the "last section + footer = one screen" rule,
  // and hide the header / WhatsApp button once the footer is reached.
  useEffect(() => {
    const el = ref.current;
    const root = document.documentElement;
    const ro = new ResizeObserver(() => root.style.setProperty('--footer-h', `${el.offsetHeight}px`));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => root.classList.toggle('at-footer', e.isIntersecting), {
      rootMargin: '0px 0px -2px 0px',
    });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);

  const openPolicy = () => window.dispatchEvent(new CustomEvent('policy:open', { detail: 'privacy' }));

  return (
    <footer ref={ref} className="site-footer on-dark">
      <div className="wrap footer-row">
        <Link href="/" prefetch={false} className="footer-brand" aria-label="Yin Yoga Therapy Training, home">
          <Img name="logo-footer" alt="" sizes="56px" />
          <span>Yin Yoga Therapy Training</span>
        </Link>
        <nav className="footer-nav" aria-label="Footer">
          <Link href="/" prefetch={false}>Home</Link>
          {NAV.map((n) => <Link key={n.href} href={n.href} prefetch={false}>{n.label}</Link>)}
          <button type="button" onClick={openPolicy}>Policies</button>
        </nav>
        <div className="footer-contact">
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <div className="socials">
            <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><IconWhatsapp /></a>
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><IconInstagram /></a>
            <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><IconFacebook /></a>
            <a href={CONTACT.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><IconYoutube /></a>
          </div>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© 2024–2026 Yin Yoga Therapy Training. {CONTACT.org}, a Yoga Alliance Registered Yoga School.</p>
      </div>
    </footer>
  );
}
