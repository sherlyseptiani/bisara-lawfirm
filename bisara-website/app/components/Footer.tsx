'use client';

import Link from 'next/link';
import content from '@/content.json';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap">
        <hr className="rule" style={{ marginBottom: 'clamp(48px,6vw,80px)' }} />
        <div className="footer-top">
          <div className="footer-col lead">
            <Link href={content.nav.homeHref} className="brand" style={{ fontSize: '1.7rem' }}>
              Bisara<span className="amp">&</span>Co.<small>Advocates</small>
            </Link>
            <p className="footer-blurb">{content.footer.blurb}</p>
          </div>
          <div className="footer-col">
            <h4>{content.footer.navTitle}</h4>
            {content.nav.items.map((n) => (
              <Link key={n.id} href={n.href}>
                {n.label}
              </Link>
            ))}
          </div>
          <div className="footer-col">
            <h4>{content.footer.contactTitle}</h4>
            <a href={`tel:${content.firm.phone.replace(/\s/g, '')}`}>{content.firm.phone}</a>
            <a href={`mailto:${content.firm.email}`}>{content.firm.email}</a>
            <p>{content.firm.city}</p>
            <p>{content.firm.hours}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {year} {content.firm.full}. {content.footer.copyright}
          </span>
          <span className="dot-sep">
            {content.footer.legalLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
