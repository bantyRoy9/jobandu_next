import { getTranslation, SUPPORTED_LANGS } from '@/lib/translations';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Floaters from '@/components/ui/Floaters';
import ScrollReveal from '@/components/ui/ScrollReveal';
import JobsClient from './JobsClient';

export function generateStaticParams() { return SUPPORTED_LANGS.map(lang => ({ lang })); }
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; const t = getTranslation(lang);
  return { title: `${t.jobs.title} | ${t.siteTitle}` };
}

export default async function JobsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; const t = getTranslation(lang);
  return (
    <>
      <ScrollReveal />
      <Header lang={lang} t={t} />
      <main>
        <div className="page-header">
          <div className="glow-orb glow-orb-primary" style={{ width:400,height:400,top:-100,right:'10%',opacity:.5 }} />
          <div style={{ position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)',backgroundSize:'60px 60px' }} />
          <div style={{ position:'relative',zIndex:1 }}>
            <div className="section-label light center">{t.home.jobsLabel}</div>
            <h1 className="page-header-title">{t.jobs.title}</h1>
            <p className="page-header-desc">{t.jobs.subtitle}</p>
          </div>
        </div>
        <JobsClient lang={lang} t={t} />
      </main>
      <Footer lang={lang} t={t} />
      <Floaters lang={lang} t={t} />
    </>
  );
}
