'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { Translation } from '@/types';
import AdminLoginModal from '@/components/admin/AdminLoginModal';

const NAV = [
  { key: 'home' as const, slug: '' },
  { key: 'services' as const, slug: 'services' },
  { key: 'about' as const, slug: 'about' },
  { key: 'applicants' as const, slug: 'for-applicants' },
  { key: 'jobs' as const, slug: 'jobs' },
  { key: 'contact' as const, slug: 'contact' },
];
const ICONS: Record<string, string> = { home: '🏠', services: '💼', about: 'ℹ️', applicants: '👷', jobs: '📋', contact: '📞' };
const LANGS = ['en', 'de', 'dk'];

export default function Header({ lang, t, transparent = false }: { lang: string; t: Translation; transparent?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [showCta, setShowCta] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 20); setShowCta(window.scrollY > 300); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const switchLang = useCallback((l: string) => {
    if (l === lang) return;
    const segs = pathname.split('/').filter(Boolean);
    const i = segs.findIndex(s => LANGS.includes(s));
    if (i !== -1) segs[i] = l; else segs.unshift(l);
    router.push('/' + segs.join('/'));
  }, [lang, pathname, router]);

  const isActive = (slug: string) => {
    const cur = pathname.split('/').filter(s => !LANGS.includes(s)).filter(Boolean).join('/');
    return slug === '' ? cur === '' : cur.startsWith(slug);
  };

  const hClass = transparent && !scrolled
    ? 'header transparent'
    : 'header scrolled';

  return (
    <>
      <header className={hClass} id="main-header">
        <div className="header-inner">
          {/* Logo */}
          <Link href={`/${lang}`} className="logo">
            <div className="logo-mark">J</div>
            <span className="logo-text">job<span>andu</span></span>
          </Link>

          {/* Desktop nav */}
          <nav className="nav" id="desktop-nav">
            {NAV.map(n => (
              <Link key={n.key} href={`/${lang}${n.slug ? `/${n.slug}` : ''}`}
                className={`nav-link${isActive(n.slug) ? ' active' : ''}`}>
                {t.nav[n.key]}
              </Link>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexShrink: 0 }}>
            <div className="lang-switcher">
              {LANGS.map(l => (
                <button key={l} className={`lang-btn${lang === l ? ' active' : ''}`} onClick={() => switchLang(l)}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            {/* Admin login — opens modal */}
            <button
              className="admin-header-btn"
              id="admin-login-btn"
              onClick={() => setAdminModalOpen(true)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              {t.nav.adminLogin}
            </button>
            {showCta && (
              <button className="btn btn-primary btn-sm" onClick={() => setApplyOpen(true)}
                style={{ display: 'inline-flex' }}>
                {t.common.applyNow}
              </button>
            )}
            <button className={`menu-toggle${mobileOpen ? ' open' : ''}`} id="menu-toggle"
              aria-label="Open menu" onClick={() => setMobileOpen(!mobileOpen)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* Nav overlay */}
      <div className={`nav-overlay${mobileOpen ? ' open' : ''}`} id="nav-overlay"
        onClick={() => setMobileOpen(false)} />

      {/* Mobile nav */}
      <nav className={`mobile-nav${mobileOpen ? ' open' : ''}`} id="mobile-nav">
        {NAV.map(n => (
          <Link key={n.key} href={`/${lang}${n.slug ? `/${n.slug}` : ''}`}
            className={`mobile-nav-link${isActive(n.slug) ? ' active' : ''}`}
            onClick={() => setMobileOpen(false)}>
            <span style={{ fontSize: '1.125rem' }}>{ICONS[n.key]}</span>
            {t.nav[n.key]}
          </Link>
        ))}
        <div className="mobile-nav-divider" />
        <button
          className="mobile-nav-link"
          style={{ border: '1px solid rgba(255,255,255,.12)', background: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}
          onClick={() => { setAdminModalOpen(true); setMobileOpen(false); }}
        >
          <span style={{ fontSize: '1.125rem' }}>🔒</span>
          {t.nav.adminLogin}
        </button>
        <button className="btn btn-primary btn-full" onClick={() => { setApplyOpen(true); setMobileOpen(false); }}>
          {t.common.applyNow}
        </button>
        <div className="mobile-lang-switcher">
          {LANGS.map(l => (
            <button key={l} className={`mobile-lang-btn${lang === l ? ' active' : ''}`}
              onClick={() => { switchLang(l); setMobileOpen(false); }}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </nav>

      {/* Inline apply modal */}
      {applyOpen && <ApplyModalInline t={t} onClose={() => setApplyOpen(false)} />}

      {/* Admin login modal */}
      {adminModalOpen && <AdminLoginModal onClose={() => setAdminModalOpen(false)} />}
    </>
  );
}

function ApplyModalInline({ t, jobTitle, onClose }: { t: Translation; jobTitle?: string; onClose: () => void }) {
  const [fileName, setFileName] = useState('');
  const [done, setDone] = useState(false);
  const [apiMessage, setApiMessage] = useState('');

  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [onClose]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const fd = new FormData(e.currentTarget);
    
    // Map our form fields to the API's expected fields
    const nationality = fd.get('nationality') as string;
    const position = fd.get('position') as string || jobTitle || 'General';
    
    // The API requires: location, skills (JSON array), experience_years (int)
    fd.set('location', nationality || 'Not specified');
    fd.set('skills', JSON.stringify([position]));
    fd.set('experience_years', '0');
    
    try {
      // NOTE: Using the known public API base url
      const res = await fetch('https://139f-103-184-70-128.ngrok-free.app/api/applicants/', {
        method: 'POST',
        body: fd
      });
      
      if (!res.ok) {
        let msg = `Error ${res.status}`;
        try { const errData = await res.json(); msg = errData.detail || msg; } catch { /* noop */ }
        throw new Error(msg);
      }
      
      try {
        const data = await res.json();
        if (data && data.message) setApiMessage(data.message);
      } catch { /* noop */ }
      
      setDone(true);
    } catch (err) {
      setError((err as Error).message || 'Failed to submit application.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay open" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>✕</button>
        {done ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
            <h2 className="modal-title">{t.applyForm.successTitle}</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '.5rem' }}>{apiMessage || t.applyForm.successMsg}</p>
            <button className="btn btn-primary" style={{ marginTop: '2rem' }} onClick={onClose}>{t.common.close}</button>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: '2rem' }}>
              <h2 className="modal-title">{jobTitle ? `${t.applyForm.title}: ${jobTitle}` : t.applyForm.generalTitle}</h2>
              <p className="modal-subtitle">{t.applyForm.subtitle}</p>
            </div>
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1rem' }}>
                <FG label={t.applyForm.name} req><input name="name" type="text" required placeholder={t.applyForm.namePlaceholder} className="form-input" /></FG>
                <FG label={t.applyForm.nationality} req><input name="nationality" type="text" required placeholder={t.applyForm.nationalityPlaceholder} className="form-input" /></FG>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1rem' }}>
                <FG label={t.applyForm.dob} req><input name="dob" type="text" required placeholder={t.applyForm.dobPlaceholder} className="form-input" /></FG>
                <FG label={t.applyForm.phone}><input name="phone" type="tel" placeholder={t.applyForm.phonePlaceholder} className="form-input" /></FG>
              </div>
              <FG label={t.applyForm.email} req><input name="email" type="email" required placeholder={t.applyForm.emailPlaceholder} className="form-input" /></FG>
              <FG label={t.applyForm.position}>
                <select name="position" className="form-select" defaultValue={jobTitle || ''}>
                  <option value="">{t.applyForm.positionPlaceholder}</option>
                  <option>Forklift Driver / Gabelstaplerfahrer</option>
                  <option>Warehouse Worker / Lagerarbeiter</option>
                  <option>Production Worker / Produktionshelfer</option>
                  <option>Truck Driver (CE) / LKW-Fahrer</option>
                  <option>Parcel Sorting / Paketsortierung</option>
                  <option>Quality Inspector / Qualitätsprüfer</option>
                  <option>Other / Sonstiges</option>
                </select>
              </FG>
              <FG label={t.applyForm.cv}>
                <div className="file-upload-area">
                  <input type="file" name="cv" accept=".pdf" onChange={e => setFileName(e.target.files?.[0]?.name || '')} />
                  <div style={{ fontSize: '2.25rem', marginBottom: '.75rem' }}>📄</div>
                  {fileName
                    ? <p style={{ fontSize: '.875rem', fontWeight: 600, color: 'var(--color-primary)' }}>{fileName}</p>
                    : <>
                        <p style={{ fontSize: '.875rem', color: 'var(--color-text-secondary)' }}>
                          <strong style={{ color: 'var(--color-primary)' }}>{t.applyForm.cvDrag}</strong>
                        </p>
                        <p style={{ fontSize: '.75rem', color: 'var(--color-text-muted)', marginTop: '.25rem' }}>{t.applyForm.cvHint}</p>
                      </>
                  }
                </div>
              </FG>
              {error && (
                <div className="admin-alert admin-alert-error" style={{ marginBottom: '.5rem', padding: '.75rem' }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  {error}
                </div>
              )}
              <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
                {loading ? (
                  <><span className="admin-spinner" /> Submitting...</>
                ) : (
                  <><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> {t.applyForm.submit}</>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

function FG({ label, req, children }: { label: string; req?: boolean; children: React.ReactNode }) {
  return (
    <div className="form-group">
      <label className="form-label">{label}{req && <span className="req"> *</span>}</label>
      {children}
    </div>
  );
}
