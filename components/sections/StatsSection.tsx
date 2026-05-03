'use client';
import { useEffect, useRef, useState } from 'react';
import type { Translation } from '@/types';

function Counter({ target, suffix, isVisible }: { target: number; suffix: string; isVisible: boolean }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    const steps = 60; const dur = 1600;
    let step = 0;
    const t = setInterval(() => {
      step++;
      setVal(Math.round((target / steps) * step));
      if (step >= steps) { setVal(target); clearInterval(t); }
    }, dur / steps);
    return () => clearInterval(t);
  }, [isVisible, target]);
  return <>{val}{suffix}</>;
}

function StatCard({ num, label, target, suffix }: { num: string; label: string; target: number; suffix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: .5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="stat-card reveal">
      <div className="stat-number"><Counter target={target} suffix={suffix} isVisible={vis} /></div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function StatsSection({ t }: { t: Translation }) {
  const stats = [
    { num: t.home.stat1Num, label: t.home.stat1Label, target: 500, suffix: '+' },
    { num: t.home.stat2Num, label: t.home.stat2Label, target: 200, suffix: '+' },
    { num: t.home.stat3Num, label: t.home.stat3Label, target: 15,  suffix: '+' },
    { num: t.home.stat4Num, label: t.home.stat4Label, target: 98,  suffix: '%' },
  ];
  return (
    <section style={{ background:'var(--gradient-primary)', padding:'5rem 0' }}>
      <div style={{ width:'100%', maxWidth:'var(--max-width)', margin:'0 auto', padding:'0 1.5rem' }}>
        <div style={{ textAlign:'center', marginBottom:'3rem' }} className="reveal">
          <div className="section-label light center">{t.home.statsLabel}</div>
          <h2 style={{ fontSize:'clamp(1.75rem,3vw,2.25rem)', fontWeight:800, color:'#fff', fontFamily:'var(--font-display)' }}>
            {t.home.statsTitle}
          </h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1rem' }} className="stats-grid stagger">
          {stats.map((s, i) => <StatCard key={i} {...s} />)}
        </div>
      </div>
      <style jsx>{`
        @media(max-width:640px){ .stats-grid{ grid-template-columns:repeat(2,1fr) !important; } }
      `}</style>
    </section>
  );
}
