import { getTranslation, SUPPORTED_LANGS } from '@/lib/translations';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Floaters from '@/components/ui/Floaters';
import ScrollReveal from '@/components/ui/ScrollReveal';
import ContactForm from './ContactForm';

export function generateStaticParams() { return SUPPORTED_LANGS.map(lang => ({ lang })); }
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; const t = getTranslation(lang);
  return { title: `${t.contact.headerTitle} | ${t.siteTitle}` };
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; const t = getTranslation(lang);
  const info = [
    { icon:'📍', label:t.contact.addressLabel, value:t.company.address, href:undefined },
    { icon:'📞', label:t.contact.phoneLabel, value:t.company.phone, href:`tel:${t.company.phone}` },
    { icon:'✉️', label:t.contact.emailLabel, value:t.company.email, href:`mailto:${t.company.email}` },
    { icon:'🕐', label:t.contact.hoursLabel, value:t.company.hours, href:undefined },
  ];
  return (
    <>
      <ScrollReveal />
      <Header lang={lang} t={t} />
      <main>
        <div className="page-header">
          <div className="glow-orb glow-orb-primary" style={{ width:400,height:400,top:-100,left:'5%',opacity:.5 }} />
          <div style={{ position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)',backgroundSize:'60px 60px' }} />
          <div style={{ position:'relative',zIndex:1 }}>
            <div className="section-label light center">{t.contact.label}</div>
            <h1 className="page-header-title">{t.contact.headerTitle}</h1>
            <p className="page-header-desc">{t.contact.headerDesc}</p>
          </div>
        </div>
        <section style={{ padding:'5rem 0' }}>
          <div style={{ width:'100%',maxWidth:'var(--max-width)',margin:'0 auto',padding:'0 1.5rem' }}>
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1.4fr',gap:'4rem',alignItems:'start' }} className="contact-grid">
              <div className="reveal">
                <div className="section-label">{t.contact.label}</div>
                <h2 style={{ fontSize:'clamp(1.75rem,3vw,2.25rem)',fontWeight:800,fontFamily:'var(--font-display)',marginBottom:'1rem' }}>{t.contact.title}</h2>
                <p style={{ fontSize:'1.0625rem',color:'var(--color-text-secondary)',lineHeight:1.7,marginBottom:'2.5rem' }}>{t.contact.subtitle}</p>
                <div style={{ display:'flex',flexDirection:'column',gap:'1.5rem' }}>
                  {info.map((item,i) => (
                    <div key={i} style={{ display:'flex',alignItems:'flex-start',gap:'1rem' }}>
                      <div style={{ width:44,height:44,background:'var(--color-primary-glow)',borderRadius:'1rem',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.25rem',flexShrink:0 }}>{item.icon}</div>
                      <div>
                        <div style={{ fontSize:'.75rem',fontWeight:600,textTransform:'uppercase' as const,letterSpacing:'.1em',color:'var(--color-text-muted)',marginBottom:'.25rem' }}>{item.label}</div>
                        {item.href
                          ? <a href={item.href} style={{ fontSize:'1rem',fontWeight:500,color:'var(--color-primary)' }}>{item.value}</a>
                          : <span style={{ fontSize:'1rem',fontWeight:500 }}>{item.value}</span>}
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop:'2.5rem',borderRadius:'1.25rem',overflow:'hidden',border:'1px solid var(--color-border)',height:220,background:'var(--color-surface-3)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'.5rem',color:'var(--color-text-muted)' }}>
                  <div style={{ fontSize:'2rem' }}>🗺️</div>
                  <span style={{ fontSize:'.9375rem',fontWeight:500 }}>Bremen, Germany</span>
                  <span style={{ fontSize:'.8125rem' }}>Musterstraße 12, 28195</span>
                </div>
              </div>
              <ContactForm t={t} />
            </div>
          </div>
        </section>
        <section style={{ padding:'4rem 0',background:'var(--color-surface-2)' }}>
          <div style={{ width:'100%',maxWidth:900,margin:'0 auto',padding:'0 1.5rem' }}>
            <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'1.5rem',textAlign:'center' }} className="quick-contact-grid reveal">
              {[
                { icon:'📞', label:'Call Us', value:t.company.phone, href:`tel:${t.company.phone}` },
                { icon:'✉️', label:'Email Us', value:t.company.email, href:`mailto:${t.company.email}` },
                { icon:'🕐', label:'Office Hours', value:t.company.hours, href:undefined },
              ].map((c,i) => (
                <div key={i} style={{ background:'#fff',borderRadius:'1.25rem',padding:'2rem',border:'1px solid var(--color-border)' }}>
                  <div style={{ fontSize:'2rem',marginBottom:'.75rem' }}>{c.icon}</div>
                  <div style={{ fontSize:'.875rem',fontWeight:600,color:'var(--color-text-muted)',textTransform:'uppercase' as const,letterSpacing:'.08em',marginBottom:'.375rem' }}>{c.label}</div>
                  {c.href ? <a href={c.href} style={{ fontSize:'1rem',fontWeight:600,color:'var(--color-primary)' }}>{c.value}</a>
                    : <span style={{ fontSize:'.9375rem',fontWeight:500 }}>{c.value}</span>}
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
