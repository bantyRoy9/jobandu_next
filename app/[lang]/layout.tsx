import { SUPPORTED_LANGS } from '@/lib/translations';
import AmbientEffects from '@/components/AmbientEffects';
import TransitionWrapper from '@/components/TransitionWrapper';

export function generateStaticParams() { return SUPPORTED_LANGS.map(lang => ({ lang })); }

export default async function LangLayout({ children }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  return (
    <>
      <AmbientEffects />
      <TransitionWrapper>
        {children}
      </TransitionWrapper>
    </>
  );
}
