'use client';
import { useState } from 'react';
import type { Translation } from '@/types';

export default function ContactForm({ t }: { t: Translation }) {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const fd = new FormData(e.currentTarget);
    
    // Map to API required structure
    const payload = {
      company_name: fd.get('companyName') as string,
      contact_person: fd.get('contactPerson') as string,
      email: fd.get('email') as string,
      phone: fd.get('phone') as string || 'Not provided',
      requirements: (fd.get('requirements') as string).split(',').map(s => s.trim()).filter(Boolean),
      location: fd.get('location') as string,
      notes: fd.get('message') as string,
    };

    try {
      const res = await fetch('https://139f-103-184-70-128.ngrok-free.app/api/employers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        let msg = `Error ${res.status}`;
        try { const errData = await res.json(); msg = errData.detail || msg; } catch { /* noop */ }
        throw new Error(msg);
      }
      
      setDone(true);
    } catch (err) {
      setError((err as Error).message || 'Failed to submit request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reveal" style={{ background:'#fff',borderRadius:'2rem',padding:'2.5rem',border:'1px solid var(--color-border)',boxShadow:'0 25px 50px -12px rgba(0,0,0,.1)' }}>
      <h3 style={{ fontSize:'1.375rem',fontWeight:700,fontFamily:'var(--font-display)',marginBottom:'1.75rem' }}>{t.contact.formTitle}</h3>
      {done ? (
        <div style={{ textAlign:'center',padding:'3rem 0' }}>
          <div style={{ fontSize:'4rem',marginBottom:'1rem' }}>✅</div>
          <h3 style={{ fontSize:'1.25rem',fontWeight:700,marginBottom:'.5rem',fontFamily:'var(--font-display)' }}>Message Sent!</h3>
          <p style={{ color:'var(--color-text-secondary)',lineHeight:1.6 }}>{t.contact.successMsg}</p>
          <button className="btn btn-outline-dark" style={{ marginTop:'1.5rem' }} onClick={() => setDone(false)}>Send Another</button>
        </div>
      ) : (
        <form onSubmit={submit} style={{ display:'flex',flexDirection:'column',gap:'1.25rem' }}>
          <FG label="Company Name" req><input name="companyName" type="text" required placeholder="Your company name" className="form-input" /></FG>
          <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:'1rem' }}>
            <FG label="Contact Person" req><input name="contactPerson" type="text" required placeholder="John Doe" className="form-input" /></FG>
            <FG label={t.contact.formEmail} req><input name="email" type="email" required placeholder="you@example.com" className="form-input" /></FG>
          </div>
          <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:'1rem' }}>
            <FG label="Phone"><input name="phone" type="tel" placeholder="+49..." className="form-input" /></FG>
            <FG label="Location" req><input name="location" type="text" required placeholder="City or Region" className="form-input" /></FG>
          </div>
          <FG label="Requirements (comma separated)" req><input name="requirements" type="text" required placeholder="e.g. Warehouse Worker, Forklift Driver" className="form-input" /></FG>
          <FG label="Additional Notes" req><textarea name="message" required placeholder="Tell us more about your needs..." className="form-textarea" rows={5} /></FG>
          
          {error && (
            <div className="admin-alert admin-alert-error" style={{ marginBottom: '.5rem', padding: '.75rem' }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
            {loading ? 'Sending...' : (
              <><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> {t.contact.formSubmit}</>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
function FG({ label, req, children }: { label: string; req?: boolean; children: React.ReactNode }) {
  return (
    <div className="form-group">
      <label className="form-label">{label}{req && <span className="req"> *</span>}</label>
      {children}
    </div>
  );
}
