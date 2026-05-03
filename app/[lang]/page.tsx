import { getTranslation, SUPPORTED_LANGS } from '@/lib/translations';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Floaters from '@/components/ui/Floaters';
import ScrollReveal from '@/components/ui/ScrollReveal';
import HeroSection from '@/components/sections/HeroSection';
import StatsSection from '@/components/sections/StatsSection';
import { ServicesPreview, CTABanner, WhySection, JobsPreview } from '@/components/sections/HomeSections';

import DualApplySection from '@/components/sections/DualApplySection';

export function generateStaticParams() {
  return SUPPORTED_LANGS.map(lang => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getTranslation(lang);
  return { title: t.siteTitle, description: t.siteDescription };
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getTranslation(lang);

  return (
    <>
      <ScrollReveal />
      <Header lang={lang} t={t} transparent />
      <main>
        <HeroSection lang={lang} t={t} />
        <StatsSection t={t} />
        <ServicesPreview lang={lang} t={t} />
        <CTABanner lang={lang} t={t} />
        <DualApplySection t={t} />
        <WhySection t={t} />
        <JobsPreview lang={lang} t={t} />
      </main>
      <Footer lang={lang} t={t} />
      <Floaters lang={lang} t={t} />
    </>
  );
}
