'use client';
import { useState } from 'react';
import Link from 'next/link';
import type { Translation } from '@/types';
import ApplyModal from './ApplyModal';

export default function HeroSection({ lang, t }: { lang: string; t: Translation }) {
  const [applyOpen, setApplyOpen] = useState(false);

  return (
    <>
      <section className="hero" id="hero">
        {/* bg grid */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }} />
        {/* glow orbs */}
        <div className="glow-orb glow-orb-primary" style={{ width: 600, height: 600, top: -200, left: -100, opacity: .5 }} />
        <div className="glow-orb glow-orb-secondary" style={{ width: 400, height: 400, bottom: -100, right: '10%', opacity: .4 }} />

        <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 'var(--max-width)', margin: '0 auto', padding: 'calc(var(--header-height) + 3rem) 1.5rem 4rem', display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: '3rem' }} className="hero-grid">

          {/* Left */}
          <div>
            <div className="hero-badge">{t.home.heroLabel}</div>
            <h1 className="hero-title">
              {t.home.heroTitle}<br />
              <span className="hero-highlight">{t.home.heroHighlight}</span>
            </h1>
            <p style={{ fontSize: '1.125rem', color: 'rgba(255,255,255,.7)', lineHeight: 1.7, marginBottom: '2rem', maxWidth: 500 }}>{t.home.heroDesc}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <button className="btn btn-primary btn-lg" onClick={() => setApplyOpen(true)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
                {t.home.heroCta1}
              </button>
              <Link href={`/${lang}/jobs`} className="btn btn-secondary btn-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" /></svg>
                {t.home.heroCta2}
              </Link>
            </div>

            {/* Trust numbers */}
            <div className="hero-trust">
              {[
                { num: t.home.heroTrust1, label: t.home.heroTrust1Label },
                { num: t.home.heroTrust2, label: t.home.heroTrust2Label },
                { num: t.home.heroTrust3, label: t.home.heroTrust3Label },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-primary)', fontFamily: 'var(--font-display)' }}>{item.num}</div>
                    <div style={{ fontSize: '.75rem', color: 'rgba(255,255,255,.5)' }}>{item.label}</div>
                  </div>
                  {i < 2 && <div className="hero-trust-sep" />}
                </div>
              ))}
            </div>
          </div>

          {/* Right — Premium Visual */}
          <div className="hero-visual" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', height: '500px' }}>

            {/* Background blurred panel */}
            <div style={{ position: 'absolute', width: '340px', height: '460px', background: 'rgba(255,255,255,.02)', borderRadius: '2rem', transform: 'rotate(-5deg)', border: '1px solid rgba(255,255,255,.05)' }}></div>

            {/* Main Image Container */}
            <div style={{ position: 'absolute', width: '340px', height: '460px', background: 'linear-gradient(145deg, #1e293b, #0f172a)', borderRadius: '2rem', border: '1px solid rgba(255,255,255,.1)', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
              <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url("/hero_warehouse.png")', backgroundSize: 'cover', backgroundPosition: 'center', opacity: .5, mixBlendMode: 'overlay', filter: 'grayscale(0.3)' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #0f172a 5%, transparent 60%)' }} />
              <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '.375rem', padding: '.25rem .75rem', background: 'rgba(16, 185, 129, 0.2)', borderRadius: '99px', fontSize: '.75rem', color: '#10b981', fontWeight: 700, marginBottom: '1rem', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                  <span style={{ width: 6, height: 6, background: '#10b981', borderRadius: '50%', boxShadow: '0 0 8px #10b981' }}></span> Local Talent
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-display)', marginBottom: '.5rem', lineHeight: 1.2 }}>Your Team,<br />Ready Today.</div>
                <div style={{ fontSize: '.875rem', color: 'rgba(255,255,255,.7)' }}>We connect top specialists with industry leaders in record time.</div>
              </div>
            </div>

            {/* Floating glass card 1 */}
            <div style={{ position: 'absolute', top: '15%', right: '-15%', background: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,.1)', padding: '1.25rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: '0 10px 30px -5px rgba(0,0,0,0.5)', animation: 'float 4s ease-in-out infinite' }}>
              <div style={{ width: '44px', height: '44px', background: 'linear-gradient(135deg, var(--color-primary), #059669)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold', fontSize: '1.25rem' }}>🏅</div>
              <div>
                <div style={{ fontSize: '.7rem', color: 'rgba(255,255,255,.6)', textTransform: 'uppercase', letterSpacing: '.05em', fontWeight: 600 }}>Success Rate</div>
                <div style={{ fontSize: '1.25rem', color: '#fff', fontWeight: 800, fontFamily: 'var(--font-display)' }}>99.2%</div>
              </div>
            </div>

            {/* Floating glass card 2 */}
            <div style={{ position: 'absolute', bottom: '25%', left: '-20%', background: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,.1)', padding: '1.25rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: '0 10px 30px -5px rgba(0,0,0,0.5)', animation: 'float 5s ease-in-out infinite reverse' }}>
              <div style={{ width: '44px', height: '44px', background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold', fontSize: '1.25rem' }}>⚡</div>
              <div>
                <div style={{ fontSize: '.7rem', color: 'rgba(255,255,255,.6)', textTransform: 'uppercase', letterSpacing: '.05em', fontWeight: 600 }}>Placements</div>
                <div style={{ fontSize: '1.25rem', color: '#fff', fontWeight: 800, fontFamily: 'var(--font-display)' }}>2,500+</div>
              </div>
            </div>

            {/* Glowing accent circle */}
            <div style={{ position: 'absolute', width: '100px', height: '100px', background: 'var(--color-primary)', filter: 'blur(60px)', right: '10%', top: '30%', opacity: 0.4, zIndex: -1 }}></div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '.375rem', opacity: .5, animation: 'float 2s ease-in-out infinite' }}>
          <span style={{ fontSize: '.7rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '.1em' }}>Scroll</span>
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none" stroke="white" strokeWidth="1.5"><rect x="1" y="1" width="14" height="22" rx="7" /><circle cx="8" cy="8" r="2" fill="white" /></svg>
        </div>

        <style jsx>{`
          @media(max-width:900px){ .hero-grid{ grid-template-columns:1fr !important; padding-top:calc(var(--header-height) + 4rem) !important; } .hero-visual{ display:none !important; } }
        `}</style>
      </section>

      <ApplyModal style={{ height: '100vh' }} isOpen={applyOpen} onClose={() => setApplyOpen(false)} t={t} />
    </>
  );
}
