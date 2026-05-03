'use client';
import type { JobListing, Translation } from '@/types';

export default function JobCard({ job, t, onApply }: { job: JobListing; t: Translation; onApply: (title: string) => void }) {
  return (
    <div className="job-card glowing-border-card reveal" style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '1.5rem', background: '#fff' }}>
      {/* Header */}
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:'.75rem' }}>
        <div>
          <div style={{ fontSize:'.75rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'.1em', color:'var(--color-primary)', marginBottom:'.5rem' }}>{job.category}</div>
          <h3 style={{ fontSize:'1.25rem', fontWeight:800, fontFamily:'var(--font-display)', color:'var(--color-secondary)' }}>{job.title}</h3>
        </div>
        <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'.375rem', flexShrink:0 }}>
          {job.urgent && (
            <span style={{ padding:'4px 12px', fontSize:'.7rem', fontWeight:800, borderRadius:'9999px', background:'rgba(239,68,68,.1)', color:'var(--color-error)', border: '1px solid rgba(239,68,68,.2)' }}>
              {t.common.urgent}
            </span>
          )}
          <span style={{ padding:'4px 12px', fontSize:'.7rem', fontWeight:700, borderRadius:'9999px', background:'var(--color-surface-3)', color:'var(--color-text-secondary)', border: '1px solid var(--color-border)' }}>
            {job.type}
          </span>
        </div>
      </div>

      {/* Meta */}
      <div style={{ display:'flex', flexWrap:'wrap', gap:'1rem', fontSize:'.8125rem', color:'var(--color-text-secondary)', marginTop: '1rem', marginBottom: '1rem' }}>
        <span style={{ display:'flex', alignItems:'center', gap:'.375rem', fontWeight: 600 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color:'var(--color-primary)', flexShrink:0 }}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
          {job.location}
        </span>
        <span style={{ display:'flex', alignItems:'center', gap:'.375rem', fontWeight: 600 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color:'var(--color-primary)', flexShrink:0 }}><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>
          {job.startDate}
        </span>
      </div>

      {/* Desc */}
      <p style={{ fontSize:'.9375rem', color:'var(--color-text-secondary)', lineHeight:1.6, flex:1, marginBottom: '1.5rem' }}>{job.description}</p>

      {/* Tags */}
      <div style={{ display:'flex', flexWrap:'wrap', gap:'.375rem', marginBottom: '1.5rem' }}>
        {job.requirements.slice(0, 3).map((r, i) => (
          <span key={i} style={{ padding:'4px 10px', fontSize:'.7rem', fontWeight:600, borderRadius:'6px', background:'var(--color-surface-2)', color:'var(--color-secondary)', border: '1px solid var(--color-border)' }}>
            {r}
          </span>
        ))}
      </div>

      {/* CTA */}
      <button className="btn btn-primary btn-full hover-lift" onClick={() => onApply(job.title)}>
        {t.common.applyNow}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m9 18 6-6-6-6"/></svg>
      </button>
    </div>
  );
}
