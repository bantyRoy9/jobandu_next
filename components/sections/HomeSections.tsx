'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Translation } from '@/types';
import JobCard from './JobCard';
import ApplyModal from './ApplyModal';
import { usePathname } from 'next/navigation';

const SERVICES_PREVIEW = [
  { icon: '🏭', titleKey: 'service3Title' as const, descKey: 'service3Desc' as const },
  { icon: '⚙️', titleKey: 'service4Title' as const, descKey: 'service4Desc' as const },
  { icon: '🚛', titleKey: 'service5Title' as const, descKey: 'service5Desc' as const },
];

export function ServicesPreview({ lang, t }: { lang: string; t: Translation }) {
  return (
    <section style={{ padding: '5rem 0' }}>
      <div style={{ width: '100%', maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }} className="reveal">
          <div className="section-label center">{t.home.servicesLabel}</div>
          <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.25rem)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>{t.home.servicesTitle}</h2>
          <p style={{ marginTop: '1rem', fontSize: '1.0625rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, maxWidth: 600, margin: '1rem auto 0' }}>{t.home.servicesSubtitle}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }} className="svc-grid stagger">
          {SERVICES_PREVIEW.map((s, i) => (
            <div key={i} className="service-card glowing-border-card reveal" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div className="service-card-icon" style={{ width: 56, height: 56, borderRadius: '1rem', background: 'var(--color-primary-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: '1.5rem' }}>{s.icon}</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '.75rem', fontFamily: 'var(--font-display)', color: 'var(--color-secondary)' }}>{t.services[s.titleKey]}</h3>
              <p style={{ fontSize: '.9375rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '2rem', flex: 1 }}>{t.services[s.descKey]}</p>
              <Link href={`/${lang}/services`} className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start', padding: 0, fontWeight: 700 }}>
                {t.common.learnMore}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m9 18 6-6-6-6" /></svg>
              </Link>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <Link href={`/${lang}/services`} className="btn btn-outline-dark">{t.common.learnMore}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
          </Link>
        </div>
      </div>
      <style jsx>{`
        @media(max-width:900px){ .svc-grid{ grid-template-columns:1fr !important; } }
        @media(min-width:600px) and (max-width:900px){ .svc-grid{ grid-template-columns:repeat(2,1fr) !important; } }
      `}</style>
    </section>
  );
}

export function CTABanner({ lang, t }: { lang: string; t: Translation }) {
  return (
    <section style={{ padding: '6rem 0', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'var(--gradient-hero)' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'url("/noise.png")', opacity: 0.2, mixBlendMode: 'overlay', pointerEvents: 'none' }} />

      {/* Decorative floating glow abstract shapes */}
      <div style={{ position: 'absolute', width: '300px', height: '300px', background: 'var(--color-primary)', filter: 'blur(80px)', top: '-100px', right: '-50px', opacity: 0.3, zIndex: 0, borderRadius: '50%' }} />

      <div style={{ width: '100%', maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 1.5rem', position: 'relative', zIndex: 1 }}>
        <div className="cta-banner reveal" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '3rem', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '2rem', padding: '4rem', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
          <div style={{ flex: 1, minWidth: 300 }}>
            <h2 style={{ fontSize: 'clamp(2rem,4vw,2.5rem)', fontWeight: 900, color: '#fff', marginBottom: '1rem', fontFamily: 'var(--font-display)', lineHeight: 1.2 }}>{t.home.ctaTitle}</h2>
            <p style={{ fontSize: '1.125rem', color: 'rgba(255,255,255,.7)', marginBottom: '1.5rem', maxWidth: '400px' }}>{t.home.ctaDesc}</p>
            <div style={{ fontSize: 'clamp(1.75rem,4vw,2.5rem)', fontWeight: 900, color: 'var(--color-primary)', letterSpacing: '-.02em' }}>{t.company.phone}</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: 320 }}>
            <a href={`tel:${t.company.phone}`} className="btn hover-lift" style={{ background: '#fff', color: 'var(--color-secondary)', justifyContent: 'center', padding: '1rem', fontSize: '1.0625rem' }}>
              <span style={{ fontSize: '1.25rem' }}>📞</span> {t.home.ctaBtn}
            </a>
            <Link href={`/${lang}/contact`} className="btn hover-lift" style={{ background: 'transparent', border: '2px solid rgba(255,255,255,.2)', color: '#fff', justifyContent: 'center', padding: '1rem', fontSize: '1.0625rem' }}>
              <span style={{ fontSize: '1.25rem' }}>✉️</span> {t.home.ctaBtn2}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhySection({ t }: { t: Translation }) {
  const items = [
    { icon: '📋', title: t.trust.t1Title, desc: t.trust.t1Desc },
    { icon: '🛡️', title: t.trust.t2Title, desc: t.trust.t2Desc },
    { icon: '🕐', title: t.trust.t3Title, desc: t.trust.t3Desc },
    { icon: '💚', title: t.trust.t4Title, desc: t.trust.t4Desc },
  ];
  return (
    <section style={{ padding: '5rem 0' }}>
      <div style={{ width: '100%', maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }} className="reveal">
          <div className="section-label center">{t.home.whyLabel}</div>
          <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.25rem)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>{t.home.whyTitle}</h2>
          <p style={{ marginTop: '1rem', fontSize: '1.0625rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, maxWidth: 600, margin: '1rem auto 0' }}>{t.home.whySubtitle}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.5rem' }} className="why-grid stagger">
          {items.map((item, i) => (
            <div key={i} className="trust-badge glowing-border-card reveal" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1rem' }}>
              <div className="trust-badge-icon" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{item.icon}</div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--color-secondary)' }}>{item.title}</h3>
              <p style={{ fontSize: '.9375rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        @media(max-width:900px){ .why-grid{ grid-template-columns:repeat(2,1fr) !important; } }
        @media(max-width:500px){ .why-grid{ grid-template-columns:1fr !important; } }
      `}</style>
    </section>
  );
}

export function JobsPreview({ lang, t }: { lang: string; t: Translation }) {
  const [applyOpen, setApplyOpen] = useState(false);
  const [jobTitle, setJobTitle] = useState('');
  const jobs = t.jobListings.slice(0, 3);
  const path = usePathname();
  console.log(path);
  useEffect(() => {
    if (applyOpen) {
      window.scrollTo({
        top: 0, //document.body.scrollHeight / (path.includes('for-applicants') ? 3 : 2.41),
        behavior: 'smooth'
      });
    }
  }, [applyOpen]);
  return (
    <>
      <section style={{ padding: '5rem 0', background: 'var(--color-surface-2)' }}>
        <div style={{ width: '100%', maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '3rem' }} className="reveal">
            <div>
              <div className="section-label">{t.home.jobsLabel}</div>
              <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.25rem)', fontWeight: 800, fontFamily: 'var(--font-display)' }}>{t.home.jobsTitle}</h2>
              <p style={{ marginTop: '.5rem', fontSize: '1.0625rem', color: 'var(--color-text-secondary)' }}>{t.home.jobsSubtitle}</p>
            </div>
            <Link href={`/${lang}/jobs`} className="btn btn-outline-dark">
              {t.common.viewAll}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6" /></svg>
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }} className="jobs-preview-grid stagger">
            {jobs.map(job => (
              <JobCard key={job.id} job={job} t={t} onApply={title => { setJobTitle(title); setApplyOpen(true); }} />
            ))}
          </div>
        </div>
        <style jsx>{`
          @media(max-width:900px){ .jobs-preview-grid{ grid-template-columns:1fr !important; } }
          @media(min-width:600px) and (max-width:900px){ .jobs-preview-grid{ grid-template-columns:repeat(2,1fr) !important; } }
        `}</style>
      </section>
      <ApplyModal isOpen={applyOpen} onClose={() => setApplyOpen(false)} t={t} jobTitle={jobTitle} />
    </>
  );
}
