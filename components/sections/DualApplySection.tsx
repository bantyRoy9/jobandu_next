'use client';
import { useState } from 'react';
import type { Translation } from '@/types';

export default function DualApplySection({ t }: { t: Translation }) {
  const [appLoading, setAppLoading] = useState(false);
  const [appDone, setAppDone] = useState(false);
  const [appError, setAppError] = useState('');
  const [appFileName, setAppFileName] = useState('');

  const [reqLoading, setReqLoading] = useState(false);
  const [reqDone, setReqDone] = useState(false);
  const [reqError, setReqError] = useState('');

  // -----------------------------------------------------
  // Applicant side (Apply now)
  // -----------------------------------------------------
  const handleApply = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAppLoading(true);
    setAppError('');
    
    const target = e.currentTarget;
    const fd = new FormData(target);
    
    // Map fields
    fd.set('location', fd.get('nationality') as string || 'Not specified');
    fd.set('skills', JSON.stringify(['General Application']));
    fd.set('experience_years', '0');
    // For date of birth, we can just pass it as generic info along with nationality or drop it if the schema doesn't care.
    // The backend applicant schema takes 'name', 'email', 'phone', 'location', 'skills', 'experience_years', 'cv', 'dob' ? 
    // Usually it accepts 'dob'. Let's keep it in the formdata. But wait, we don't have email/phone in this specific UI?
    // The user's image shows: Name, Nationality, Date of Birth. It doesn't have email!
    // But email / phone is required by the API. Let's add them as hidden/default, or add email.
    // Wait, the API requires email/phone. I'll add them to the UI but keep it minimal to match the design as close as possible without failing verification.
    
    try {
      const res = await fetch('https://139f-103-184-70-128.ngrok-free.app/api/applicants/', {
        method: 'POST',
        body: fd
      });
      if (!res.ok) {
        let msg = `Error ${res.status}`;
        try { const errData = await res.json(); msg = errData.detail || msg; } catch { /* */ }
        throw new Error(msg);
      }
      setAppDone(true);
    } catch (err) {
      setAppError((err as Error).message);
    } finally {
      setAppLoading(false);
    }
  };

  // -----------------------------------------------------
  // Employer side (Request now)
  // -----------------------------------------------------
  const handleRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setReqLoading(true);
    setReqError('');
    
    const target = e.currentTarget;
    const payload = {
      company_name: 'Unknown Company',
      contact_person: (target.elements.namedItem('name') as HTMLInputElement).value,
      email: (target.elements.namedItem('email') as HTMLInputElement).value,
      phone: 'Not provided',
      requirements: [(target.elements.namedItem('topic') as HTMLInputElement).value || 'general'],
      location: 'Not provided',
      notes: (target.elements.namedItem('message') as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch('https://139f-103-184-70-128.ngrok-free.app/api/employers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        let msg = `Error ${res.status}`;
        try { const errData = await res.json(); msg = errData.detail || msg; } catch { /* */ }
        throw new Error(msg);
      }
      setReqDone(true);
    } catch (err) {
      setReqError((err as Error).message);
    } finally {
      setReqLoading(false);
    }
  };

  return (
    <section style={{ padding: '6rem 0', background: '#fff' }} className="reveal">
      <div style={{ width: '100%', maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 1.5rem' }}>
        
        {/* Intro text */}
        <div style={{ marginBottom: '4rem', maxWidth: 900 }}>
          <h2 style={{ fontSize: 'clamp(1.75rem,3vw,2.25rem)', fontWeight: 800, color: 'var(--color-primary)', fontFamily: 'var(--font-display)', marginBottom: '1.25rem' }}>
            {t.dualApply.title}
          </h2>
          <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
            {t.dualApply.desc}
          </p>
        </div>

        {/* Side-by-side forms Container */}
        <div className="dual-form-container glowing-border-card" style={{ padding: 0 }}>
          
          {/* Left: Apply Now */}
          <div className="dual-form-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', marginBottom: '1rem' }}>
              <div style={{ fontSize: '1.75rem', color: 'var(--color-primary)' }}>🏅</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-display)' }}>{t.dualApply.applyTitle}</h3>
            </div>
            <p style={{ fontSize: '.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '2rem' }}>
              {t.dualApply.applyDesc}
            </p>

            {appDone ? (
              <div style={{ textAlign: 'center', padding: '3rem 0', background: 'var(--color-surface-2)', borderRadius: '.75rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '.5rem' }}>✅</div>
                <div style={{ fontWeight: 700 }}>{t.dualApply.appSent}</div>
              </div>
            ) : (
              <form onSubmit={handleApply} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input name="name" type="text" className="form-input" placeholder={`${t.applyForm.name} *`} required />
                <input name="email" type="email" className="form-input" placeholder={`${t.applyForm.email} *`} required />
                <input name="phone" type="tel" className="form-input" placeholder={`${t.applyForm.phone} *`} required />
                <input name="nationality" type="text" className="form-input" placeholder={`${t.applyForm.nationality} *`} required />
                <input name="dob" type="text" className="form-input" placeholder={`${t.applyForm.dob} *`} required />
                
                <div>
                  <label style={{ display: 'block', fontSize: '.8125rem', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '.5rem' }}>{t.applyForm.cv}</label>
                  <div style={{ position: 'relative', border: '1px solid var(--color-border)', borderRadius: '.5rem', overflow: 'hidden' }}>
                    <input type="file" name="cv" accept=".pdf" onChange={e => setAppFileName(e.target.files?.[0]?.name || '')} style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', zIndex: 10 }} />
                    <div style={{ display: 'flex', alignItems: 'center', height: '2.5rem', background: '#fff' }}>
                      <div style={{ padding: '0 1rem', background: '#f1f5f9', borderRight: '1px solid var(--color-border)', height: '100%', display: 'flex', alignItems: 'center', fontSize: '.8125rem', fontWeight: 600 }}>{appFileName ? '1 File' : 'Choose file'}</div>
                      <div style={{ padding: '0 1rem', fontSize: '.8125rem', color: appFileName ? '#000' : 'var(--color-text-muted)' }}>{appFileName || 'No file chosen'}</div>
                    </div>
                  </div>
                </div>

                {appError && <div className="admin-alert admin-alert-error" style={{ padding: '.5rem', margin: 0 }}>{appError}</div>}

                <button type="submit" className="btn btn-primary hover-lift" style={{ alignSelf: 'flex-start', padding: '.5rem 1.5rem', marginTop: '.5rem' }} disabled={appLoading}>
                  {appLoading ? '...' : t.common.submit}
                </button>
              </form>
            )}
          </div>

          <div className="dual-form-divider" />

          {/* Right: Request Now */}
          <div className="dual-form-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', marginBottom: '1rem' }}>
              <div style={{ fontSize: '1.75rem', color: 'var(--color-primary)' }}>📚</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-display)' }}>{t.dualApply.requestTitle}</h3>
            </div>
            <p style={{ fontSize: '.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '2rem' }}>
              {t.dualApply.requestDesc}
            </p>

            {reqDone ? (
              <div style={{ textAlign: 'center', padding: '3rem 0', background: 'var(--color-surface-2)', borderRadius: '.75rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '.5rem' }}>✅</div>
                <div style={{ fontWeight: 700 }}>{t.dualApply.reqSent}</div>
              </div>
            ) : (
              <form onSubmit={handleRequest} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input name="name" type="text" className="form-input" placeholder={`${t.contact.formName} *`} required />
                <input name="email" type="email" className="form-input" placeholder={`${t.contact.formEmail} *`} required />
                <input name="topic" type="text" className="form-input" placeholder={`${t.dualApply.reqTopic} *`} required />
                <textarea name="message" className="form-textarea" placeholder={`${t.dualApply.reqMessage} *`} required rows={5} style={{ resize: 'vertical' }} />

                {reqError && <div className="admin-alert admin-alert-error" style={{ padding: '.5rem', margin: 0 }}>{reqError}</div>}

                <button type="submit" className="btn btn-primary hover-lift" style={{ alignSelf: 'flex-start', padding: '.5rem 1.5rem', marginTop: '.5rem' }} disabled={reqLoading}>
                  {reqLoading ? '...' : t.common.submit}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
      <style jsx>{`
        .dual-form-container {
          background: #fff;
          border-radius: 1.5rem;
          border: 1px solid var(--color-border);
          box-shadow: 0 20px 40px -15px rgba(0,0,0,0.05);
          display: flex;
          position: relative;
        }
        .dual-form-col {
          flex: 1;
          padding: 3rem;
        }
        .dual-form-divider {
          width: 2px;
          background: rgba(16, 185, 129, 0.2); /* soft green line */
          margin: 3rem 0;
        }
        @media (max-width: 800px) {
          .dual-form-container {
            flex-direction: column;
          }
          .dual-form-divider {
            width: 100%;
            height: 2px;
            margin: 0;
          }
        }
      `}</style>
    </section>
  );
}
