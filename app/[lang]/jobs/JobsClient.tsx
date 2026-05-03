'use client';
import { useState, useMemo } from 'react';
import type { Translation } from '@/types';
import JobCard from '@/components/sections/JobCard';
import ApplyModal from '@/components/sections/ApplyModal';

export default function JobsClient({ lang, t }: { lang: string; t: Translation }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [applyOpen, setApplyOpen] = useState(false);
  const [jobTitle, setJobTitle] = useState('');

  const categories = useMemo(() => Array.from(new Set(t.jobListings.map(j => j.category))), [t.jobListings]);

  const filtered = useMemo(() => {
    return t.jobListings.filter(j => {
      const catMatch = filter === 'all' || j.category.toLowerCase() === filter.toLowerCase();
      const q = search.toLowerCase();
      const textMatch = !q || [j.title, j.category, j.location, j.description].some(f => f.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [t.jobListings, search, filter]);

  return (
    <>
      <section style={{ padding:'3rem 0 5rem' }}>
        <div style={{ width:'100%',maxWidth:'var(--max-width)',margin:'0 auto',padding:'0 1.5rem' }}>
          {/* Controls */}
          <div style={{ display:'flex',flexDirection:'column',gap:'1rem',marginBottom:'2rem' }} className="reveal">
            <div className="search-wrapper">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="search" className="search-input" placeholder={t.jobs.searchPlaceholder} value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:'.75rem' }}>
              <div style={{ display:'flex',flexWrap:'wrap',gap:'.5rem' }}>
                <button className={`filter-tab${filter==='all'?' active':''}`} onClick={() => setFilter('all')}>{t.jobs.filterAll}</button>
                {categories.map(cat => (
                  <button key={cat} className={`filter-tab${filter===cat?' active':''}`} onClick={() => setFilter(cat)}>{cat}</button>
                ))}
              </div>
              <span style={{ fontSize:'.875rem',color:'var(--color-text-muted)' }}>
                {filtered.length} position{filtered.length !== 1 ? 's' : ''} found
              </span>
            </div>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'1.5rem' }} className="jobs-grid stagger">
              {filtered.map(job => (
                <JobCard key={job.id} job={job} t={t} onApply={title => { setJobTitle(title); setApplyOpen(true); }} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign:'center',padding:'5rem 0',color:'var(--color-text-muted)' }}>
              <div style={{ fontSize:'3rem',marginBottom:'1rem' }}>🔍</div>
              <p style={{ fontSize:'1.125rem',fontWeight:500 }}>{t.jobs.noResults}</p>
            </div>
          )}
        </div>
        <style jsx>{`
          @media(max-width:900px){ .jobs-grid{ grid-template-columns:repeat(2,1fr) !important; } }
          @media(max-width:580px){ .jobs-grid{ grid-template-columns:1fr !important; } }
        `}</style>
      </section>

      {/* Don't see your role */}
      <section style={{ padding:'5rem 0',background:'var(--color-surface-2)' }}>
        <div style={{ width:'100%',maxWidth:700,margin:'0 auto',padding:'0 1.5rem',textAlign:'center' }}>
          <div className="reveal">
            <div style={{ fontSize:'4rem',marginBottom:'1rem' }}>📋</div>
            <h2 style={{ fontSize:'clamp(1.5rem,3vw,2rem)',fontWeight:800,fontFamily:'var(--font-display)',marginBottom:'1rem' }}>Don&apos;t See Your Role?</h2>
            <p style={{ fontSize:'1.0625rem',color:'var(--color-text-secondary)',marginBottom:'2rem',lineHeight:1.7 }}>
              Send us your profile anyway! We have new openings every week and will match you when the right opportunity comes.
            </p>
            <button className="btn btn-primary btn-lg" onClick={() => { setJobTitle(''); setApplyOpen(true); }}>
              {t.common.applyNow}
            </button>
          </div>
        </div>
      </section>

      <ApplyModal isOpen={applyOpen} onClose={() => setApplyOpen(false)} t={t} jobTitle={jobTitle} />
    </>
  );
}
