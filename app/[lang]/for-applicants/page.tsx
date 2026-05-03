import { getTranslation, SUPPORTED_LANGS } from '@/lib/translations';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Floaters from '@/components/ui/Floaters';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { JobsPreview } from '@/components/sections/HomeSections';

export function generateStaticParams() { return SUPPORTED_LANGS.map(lang => ({ lang })); }
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; const t = getTranslation(lang);
  return { title: `${t.applicants.headerTitle} | ${t.siteTitle}` };
}

export default async function ApplicantsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; const t = getTranslation(lang);
  const benefits = [
    { icon:'⚡', title:t.applicants.benefit1Title, desc:t.applicants.benefit1Desc },
    { icon:'💰', title:t.applicants.benefit2Title, desc:t.applicants.benefit2Desc },
    { icon:'🤝', title:t.applicants.benefit3Title, desc:t.applicants.benefit3Desc },
    { icon:'🏭', title:t.applicants.benefit4Title, desc:t.applicants.benefit4Desc },
    { icon:'🕐', title:t.applicants.benefit5Title, desc:t.applicants.benefit5Desc },
    { icon:'🛡️', title:t.applicants.benefit6Title, desc:t.applicants.benefit6Desc },
  ];
  const steps = [
    { step:'1', title:'Submit Application', desc:'Fill out our quick form or call us. Takes under 2 minutes.' },
    { step:'2', title:'Personal Interview', desc:'A brief conversation to understand your skills, experience, and availability.' },
    { step:'3', title:'Start Working', desc:'We match you with the right employer. Many start within 1–3 days.' },
  ];
  return (
    <>
      <ScrollReveal />
      <Header lang={lang} t={t} />
      <main>
        <div className="page-header">
          <div style={{ position:'absolute',inset:0,background:"url('/hero_warehouse.png') center/cover",opacity:.2 }} />
          <div className="glow-orb glow-orb-primary" style={{ width:400,height:400,top:-100,right:'10%',opacity:.5 }} />
          <div style={{ position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)',backgroundSize:'60px 60px' }} />
          <div style={{ position:'relative',zIndex:1 }}>
            <div className="section-label light center">{t.applicants.label}</div>
            <h1 className="page-header-title">{t.applicants.headerTitle}</h1>
            <p className="page-header-desc">{t.applicants.headerDesc}</p>
          </div>
        </div>
        <section style={{ padding:'5rem 0' }}>
          <div style={{ width:'100%',maxWidth:'var(--max-width)',margin:'0 auto',padding:'0 1.5rem' }}>
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:'4rem',alignItems:'center' }} className="app-intro-grid">
              <div className="reveal">
                <div className="section-label">{t.applicants.label}</div>
                <h2 style={{ fontSize:'clamp(1.75rem,3vw,2.25rem)',fontWeight:800,fontFamily:'var(--font-display)',marginBottom:'1.5rem' }}>{t.applicants.title}</h2>
                <p style={{ fontSize:'1.0625rem',color:'var(--color-text-secondary)',lineHeight:1.7 }}>{t.applicants.subtitle}</p>
              </div>
              <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem' }} className="reveal">
                {benefits.slice(0,4).map((b,i) => (
                  <div key={i} style={{ padding:'1.25rem',background:'var(--color-surface-2)',borderRadius:'1rem',border:'1px solid var(--color-border)' }}>
                    <div style={{ fontSize:'1.5rem',marginBottom:'.5rem' }}>{b.icon}</div>
                    <h3 style={{ fontSize:'.875rem',fontWeight:700,fontFamily:'var(--font-display)',marginBottom:'.375rem' }}>{b.title}</h3>
                    <p style={{ fontSize:'.8125rem',color:'var(--color-text-secondary)',lineHeight:1.6 }}>{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding:'5rem 0',background:'var(--color-surface-2)' }}>
          <div style={{ width:'100%',maxWidth:'var(--max-width)',margin:'0 auto',padding:'0 1.5rem' }}>
            <div style={{ textAlign:'center',marginBottom:'3rem' }} className="reveal">
              <div className="section-label center">{t.applicants.benefitsLabel}</div>
              <h2 style={{ fontSize:'clamp(1.75rem,3vw,2.25rem)',fontWeight:800,fontFamily:'var(--font-display)' }}>Why Choose Jobandu</h2>
            </div>
            <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'1.5rem' }} className="ben-grid stagger">
              {benefits.map((b,i) => (
                <div key={i} className="benefit-card reveal">
                  <div style={{ width:48,height:48,background:'var(--color-primary-glow)',borderRadius:'1rem',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.5rem',flexShrink:0 }}>{b.icon}</div>
                  <div>
                    <h3 style={{ fontSize:'1rem',fontWeight:700,marginBottom:'.375rem',fontFamily:'var(--font-display)' }}>{b.title}</h3>
                    <p style={{ fontSize:'.875rem',color:'var(--color-text-secondary)',lineHeight:1.6 }}>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section style={{ padding:'5rem 0' }}>
          <div style={{ width:'100%',maxWidth:'var(--max-width)',margin:'0 auto',padding:'0 1.5rem' }}>
            <div style={{ textAlign:'center',marginBottom:'3rem' }} className="reveal">
              <h2 style={{ fontSize:'clamp(1.75rem,3vw,2.25rem)',fontWeight:800,fontFamily:'var(--font-display)' }}>How to Apply</h2>
            </div>
            <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'2rem',maxWidth:900,margin:'0 auto' }} className="steps-app-grid stagger">
              {steps.map((s,i) => (
                <div key={i} className="reveal" style={{ textAlign:'center' }}>
                  <div style={{ width:56,height:56,background:'var(--gradient-green)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.25rem',fontWeight:900,color:'#fff',margin:'0 auto 1.5rem',fontFamily:'var(--font-display)' }}>{s.step}</div>
                  <h3 style={{ fontSize:'1rem',fontWeight:700,marginBottom:'.75rem',fontFamily:'var(--font-display)' }}>{s.title}</h3>
                  <p style={{ fontSize:'.875rem',color:'var(--color-text-secondary)',lineHeight:1.7 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <JobsPreview lang={lang} t={t} />
      </main>
      <Footer lang={lang} t={t} />
      <Floaters lang={lang} t={t} />
    </>
  );
}
