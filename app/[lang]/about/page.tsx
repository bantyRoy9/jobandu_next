import { getTranslation, SUPPORTED_LANGS } from '@/lib/translations';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Floaters from '@/components/ui/Floaters';
import ScrollReveal from '@/components/ui/ScrollReveal';

export function generateStaticParams() { return SUPPORTED_LANGS.map(lang => ({ lang })); }
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; const t = getTranslation(lang);
  return { title: `${t.about.headerTitle} | ${t.siteTitle}` };
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; const t = getTranslation(lang);
  const values = [
    { icon: '🤝', title: t.about.value1Title, desc: t.about.value1Desc },
    { icon: '⚡', title: t.about.value2Title, desc: t.about.value2Desc },
    { icon: '❤️', title: t.about.value3Title, desc: t.about.value3Desc },
    { icon: '🌱', title: t.about.value4Title, desc: t.about.value4Desc },
  ];
  return (
    <>
      <ScrollReveal />
      <Header lang={lang} t={t} />
      <main>
        <div className="page-header">
          <div style={{ position:'absolute',inset:0,background:"url('/office_interview.png') center/cover",opacity:.2 }} />
          <div className="glow-orb glow-orb-primary" style={{ width:400,height:400,top:-100,left:'5%',opacity:.5 }} />
          <div style={{ position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)',backgroundSize:'60px 60px' }} />
          <div style={{ position:'relative',zIndex:1 }}>
            <div className="section-label light center">{t.about.label}</div>
            <h1 className="page-header-title">{t.about.headerTitle}</h1>
            <p className="page-header-desc">{t.about.headerDesc}</p>
          </div>
        </div>

        <section style={{ padding:'5rem 0' }}>
          <div style={{ width:'100%',maxWidth:'var(--max-width)',margin:'0 auto',padding:'0 1.5rem' }}>
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:'4rem',alignItems:'center' }} className="about-story-grid">
              <div className="reveal">
                <div className="section-label">{t.about.label}</div>
                <h2 style={{ fontSize:'clamp(1.75rem,3vw,2.25rem)',fontWeight:800,fontFamily:'var(--font-display)',marginBottom:'1.5rem' }}>{t.about.title}</h2>
                <p style={{ fontSize:'1.0625rem',color:'var(--color-text-secondary)',lineHeight:1.7,marginBottom:'1.5rem' }}>{t.about.subtitle}</p>
                <div style={{ padding:'1.5rem',background:'var(--color-surface-2)',borderRadius:'1rem',borderLeft:'4px solid var(--color-primary)' }}>
                  <h3 style={{ fontSize:'1rem',fontWeight:700,marginBottom:'.5rem',fontFamily:'var(--font-display)' }}>{t.about.missionTitle}</h3>
                  <p style={{ fontSize:'.9375rem',color:'var(--color-text-secondary)',lineHeight:1.7 }}>{t.about.missionDesc}</p>
                </div>
              </div>
              <div className="reveal" style={{ position:'relative' }}>
                <div style={{ borderRadius:'1.5rem',overflow:'hidden',aspectRatio:'4/3',background:'var(--color-surface-3)' }}>
                  <img src="/office_interview.png" alt="Team" style={{ width:'100%',height:'100%',objectFit:'cover' }} />
                </div>
                <div style={{ position:'absolute',bottom:'-1.5rem',left:'-1.5rem',background:'#fff',padding:'1.25rem 1.5rem',borderRadius:'1.25rem',boxShadow:'0 25px 50px -12px rgba(0,0,0,.25)',border:'1px solid var(--color-border)' }}>
                  <div style={{ fontSize:'2rem',fontWeight:900,color:'var(--color-primary)',fontFamily:'var(--font-display)',lineHeight:1 }}>15+</div>
                  <div style={{ fontSize:'.875rem',fontWeight:500,color:'var(--color-text-secondary)',marginTop:'.25rem' }}>Years of Experience</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section style={{ padding:'5rem 0',background:'var(--color-surface-2)' }}>
          <div style={{ width:'100%',maxWidth:'var(--max-width)',margin:'0 auto',padding:'0 1.5rem' }}>
            <div style={{ textAlign:'center',marginBottom:'3rem' }} className="reveal">
              <div className="section-label center">{t.about.valuesLabel}</div>
              <h2 style={{ fontSize:'clamp(1.75rem,3vw,2.25rem)',fontWeight:800,fontFamily:'var(--font-display)' }}>{t.about.valuesTitle}</h2>
            </div>
            <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'1.5rem' }} className="values-grid stagger">
              {values.map((v,i) => (
                <div key={i} className="value-card reveal">
                  <div style={{ width:56,height:56,background:'var(--color-primary-glow)',borderRadius:'1rem',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.5rem',margin:'0 auto 1rem' }}>{v.icon}</div>
                  <h3 style={{ fontSize:'1rem',fontWeight:700,marginBottom:'.5rem',fontFamily:'var(--font-display)' }}>{v.title}</h3>
                  <p style={{ fontSize:'.875rem',color:'var(--color-text-secondary)',lineHeight:1.7 }}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding:'5rem 0' }}>
          <div style={{ width:'100%',maxWidth:'var(--max-width)',margin:'0 auto',padding:'0 1.5rem' }}>
            <div style={{ textAlign:'center',marginBottom:'3rem' }} className="reveal">
              <div className="section-label center">{t.about.teamLabel}</div>
              <h2 style={{ fontSize:'clamp(1.75rem,3vw,2.25rem)',fontWeight:800,fontFamily:'var(--font-display)',marginBottom:'.75rem' }}>{t.about.teamTitle}</h2>
              <p style={{ fontSize:'1.0625rem',color:'var(--color-text-secondary)',maxWidth:560,margin:'0 auto' }}>{t.about.teamSubtitle}</p>
            </div>
            <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'1.5rem' }} className="team-grid stagger">
              {t.team.map((m,i) => (
                <div key={i} className="team-card reveal">
                  <div style={{ background:'linear-gradient(135deg,var(--color-surface-3),var(--color-primary-glow))',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'4rem',aspectRatio:'1',padding:'1rem' }}>{m.emoji}</div>
                  <div style={{ padding:'1.5rem' }}>
                    <h3 style={{ fontSize:'1rem',fontWeight:700,marginBottom:'.25rem',fontFamily:'var(--font-display)' }}>{m.name}</h3>
                    <p style={{ fontSize:'.875rem',fontWeight:600,color:'var(--color-primary)',marginBottom:'1rem' }}>{m.role}</p>
                    <div style={{ display:'flex',flexDirection:'column',gap:'.5rem' }}>
                      <a href={`mailto:${m.email}`} style={{ display:'flex',alignItems:'center',gap:'.5rem',fontSize:'.8125rem',color:'var(--color-text-secondary)',wordBreak:'break-all' }}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,12 2,6"/></svg>
                        {m.email}
                      </a>
                      <a href={`tel:${m.phone}`} style={{ display:'flex',alignItems:'center',gap:'.5rem',fontSize:'.8125rem',color:'var(--color-text-secondary)' }}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 013 6.96a19.79 19.79 0 01-3.07-8.63A2 2 0 011.92 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                        {m.phone}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} t={t} />
      <Floaters lang={lang} t={t} />
    </>
  );
}
