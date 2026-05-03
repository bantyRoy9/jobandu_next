'use client';
import Link from 'next/link';
import type { Translation } from '@/types';

export default function Footer({ lang, t }: { lang: string; t: Translation }) {
  return (
    <footer className="footer">
      <div style={{ width: '100%', maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 1.5rem' }}>
        <div className="footer-grid">
          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Link href={`/${lang}`} className="logo" style={{ width: 'fit-content' }}>
              <div className="logo-mark">J</div>
              <span className="logo-text">job<span>andu</span></span>
            </Link>
            <p style={{ fontSize: '.875rem', lineHeight: 1.7, color: 'rgba(255,255,255,.55)', maxWidth: 280 }}>{t.footer.desc}</p>
            <div style={{ display: 'flex', gap: '.75rem', marginTop: '.5rem' }}>
              <a href="#" aria-label="Facebook" className="social-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="social-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="footer-col-title">{t.footer.quickLinks}</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
              {[{ label: t.nav.home, href: '' }, { label: t.nav.services, href: 'services' }, { label: t.nav.about, href: 'about' }, { label: t.nav.applicants, href: 'for-applicants' }, { label: t.nav.jobs, href: 'jobs' }].map(i => (
                <li key={i.href}><Link href={`/${lang}${i.href ? `/${i.href}` : ''}`} className="footer-link">{i.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="footer-col-title">{t.footer.company}</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
              <li><Link href={`/${lang}/about`} className="footer-link">{t.nav.about}</Link></li>
              <li><Link href={`/${lang}/contact`} className="footer-link">{t.nav.contact}</Link></li>
              <li><Link href="/admin/login" className="footer-link">{t.nav.adminLogin}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer-col-title">{t.footer.contact}</h4>
            <div className="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>{t.company.address}</span>
            </div>
            <div className="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 013 6.96a19.79 19.79 0 01-3.07-8.63A2 2 0 011.92 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
              <a href={`tel:${t.company.phone}`} style={{ color: 'rgba(255,255,255,.55)', transition: 'color .15s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,.55)')}>
                {t.company.phone}
              </a>
            </div>
            <div className="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,12 2,6"/></svg>
              <a href={`mailto:${t.company.email}`} style={{ color: 'rgba(255,255,255,.55)', transition: 'color .15s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,.55)')}>
                {t.company.email}
              </a>
            </div>
            <div className="footer-contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>
              <span>{t.company.hours}</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <p style={{ fontSize: '.75rem', color: 'rgba(255,255,255,.4)' }}>{t.footer.copyright}</p>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            {[t.footer.privacy, t.footer.imprint, t.footer.terms].map(item => (
              <a key={item} href="#" style={{ fontSize: '.75rem', color: 'rgba(255,255,255,.4)', transition: 'color .15s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,.7)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,.4)')}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
