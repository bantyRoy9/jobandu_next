import Link from 'next/link';
import { getTranslation, SUPPORTED_LANGS } from '@/lib/translations';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Floaters from '@/components/ui/Floaters';
import ScrollReveal from '@/components/ui/ScrollReveal';

export function generateStaticParams() { return SUPPORTED_LANGS.map(lang => ({ lang })); }
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; const t = getTranslation(lang);
  return { title: `${t.services.headerTitle} | ${t.siteTitle}` };
}

const ALL_SERVICES = [
  { icon: '⏱️', titleKey: 'service1Title' as const, descKey: 'service1Desc' as const, features: ['Immediate availability', 'Full HR & payroll', 'Flexible duration'] },
  { icon: '🎯', titleKey: 'service2Title' as const, descKey: 'service2Desc' as const, features: ['Pre-screened candidates', 'Reference checks', 'Replacement guarantee'] },
  { icon: '🏭', titleKey: 'service3Title' as const, descKey: 'service3Desc' as const, features: ['Order picking', 'Inventory management', 'Forklift operators'] },
  { icon: '⚙️', titleKey: 'service4Title' as const, descKey: 'service4Desc' as const, features: ['Assembly workers', 'Quality inspection', 'Machine operation'] },
  { icon: '🚛', titleKey: 'service5Title' as const, descKey: 'service5Desc' as const, features: ['CE/C license drivers', 'Forklift drivers', 'Local & long-haul'] },
  { icon: '💼', titleKey: 'service6Title' as const, descKey: 'service6Desc' as const, features: ['Data entry', 'Customer service', 'Admin support'] },
];
const STEPS = [
  { step: '01', title: 'Contact Us', desc: 'Reach out by phone, email, or online form. We respond within 24 hours.' },
  { step: '02', title: 'Needs Analysis', desc: 'We discuss your requirements, timeline, and specific skills needed.' },
  { step: '03', title: 'Candidate Selection', desc: 'We match and pre-screen the best candidates from our talent pool.' },
  { step: '04', title: 'Placement & Support', desc: 'Workers start immediately. We follow up to ensure everything runs smoothly.' },
];

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; const t = getTranslation(lang);
  return (
    <>
      <ScrollReveal />
      <Header lang={lang} t={t} />
      <main>
        <div className="page-header">
          <div style={{ position:'absolute',inset:0,background:"url('/services_workers.png') center/cover",opacity:.2 }} />
          <div className="glow-orb glow-orb-primary" style={{ width:400,height:400,top:-100,right:'10%',opacity:.5 }} />
          <div style={{ position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)',backgroundSize:'60px 60px' }} />
          <div style={{ position:'relative',zIndex:1 }}>
            <div className="section-label light center">{t.services.label}</div>
            <h1 className="page-header-title">{t.services.headerTitle}</h1>
            <p className="page-header-desc">{t.services.headerDesc}</p>
          </div>
        </div>

        <section style={{ padding:'5rem 0' }}>
          <div style={{ width:'100%',maxWidth:'var(--max-width)',margin:'0 auto',padding:'0 1.5rem' }}>
            <div style={{ textAlign:'center',marginBottom:'3rem' }} className="reveal">
              <h2 style={{ fontSize:'clamp(1.75rem,3vw,2.25rem)',fontWeight:800,fontFamily:'var(--font-display)',marginBottom:'1rem' }}>{t.services.title}</h2>
              <p style={{ fontSize:'1.0625rem',color:'var(--color-text-secondary)',lineHeight:1.7,maxWidth:600,margin:'0 auto' }}>{t.services.subtitle}</p>
            </div>
            <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'2rem' }} className="svc-full-grid stagger">
              {ALL_SERVICES.map((s, i) => (
                <div key={i} className="service-card reveal" style={{ display:'flex',flexDirection:'column' }}>
                  <div className="service-card-icon">{s.icon}</div>
                  <h3 style={{ fontSize:'1.125rem',fontWeight:700,marginBottom:'.75rem',fontFamily:'var(--font-display)' }}>{t.services[s.titleKey]}</h3>
                  <p style={{ fontSize:'.875rem',color:'var(--color-text-secondary)',lineHeight:1.7,marginBottom:'1rem',flex:1 }}>{t.services[s.descKey]}</p>
                  <ul style={{ display:'flex',flexDirection:'column',gap:'.5rem' }}>
                    {s.features.map((f,fi) => (
                      <li key={fi} style={{ display:'flex',alignItems:'center',gap:'.5rem',fontSize:'.875rem',color:'var(--color-text-secondary)' }}>
                        <span style={{ color:'var(--color-primary)',fontWeight:700 }}>✓</span>{f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding:'5rem 0',background:'var(--color-surface-2)' }}>
          <div style={{ width:'100%',maxWidth:'var(--max-width)',margin:'0 auto',padding:'0 1.5rem' }}>
            <div style={{ textAlign:'center',marginBottom:'3rem' }} className="reveal">
              <div className="section-label center">How It Works</div>
              <h2 style={{ fontSize:'clamp(1.75rem,3vw,2.25rem)',fontWeight:800,fontFamily:'var(--font-display)' }}>Our Simple 4-Step Process</h2>
            </div>
            <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'2rem' }} className="steps-grid stagger">
              {STEPS.map((p,i) => (
                <div key={i} className="reveal" style={{ textAlign:'center' }}>
                  <div style={{ fontSize:'3rem',fontWeight:900,color:'var(--color-primary)',opacity:.3,fontFamily:'var(--font-display)',marginBottom:'1rem' }}>{p.step}</div>
                  <h3 style={{ fontSize:'1rem',fontWeight:700,marginBottom:'.75rem',fontFamily:'var(--font-display)' }}>{p.title}</h3>
                  <p style={{ fontSize:'.875rem',color:'var(--color-text-secondary)',lineHeight:1.7 }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding:'5rem 0' }}>
          <div style={{ width:'100%',maxWidth:700,margin:'0 auto',padding:'0 1.5rem',textAlign:'center' }}>
            <div className="reveal">
              <h2 style={{ fontSize:'clamp(1.75rem,3vw,2.25rem)',fontWeight:800,fontFamily:'var(--font-display)',marginBottom:'1rem' }}>Ready to Get Started?</h2>
              <p style={{ fontSize:'1.0625rem',color:'var(--color-text-secondary)',marginBottom:'2rem',lineHeight:1.7 }}>Contact us today and we&apos;ll find the right staffing solution for you.</p>
              <Link href={`/${lang}/contact`} className="btn btn-primary btn-lg">{t.common.contactUs}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} t={t} />
      <Floaters lang={lang} t={t} />
    </>
  );
}
