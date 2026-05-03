'use client';
import { useEffect, useState } from 'react';
import type { Translation } from '@/types';
import { PUBLIC_API_BASE } from '@/lib/admin-api';

interface Props { isOpen: boolean; onClose: () => void; t: Translation; jobTitle?: string; style?: React.CSSProperties; }

export default function ApplyModal({ isOpen, onClose, t, jobTitle, style }: Props) {
  const [fileName, setFileName] = useState('');
  const [done, setDone] = useState(false);
  const [apiMessage, setApiMessage] = useState('');

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (!isOpen) { setDone(false); setFileName(''); }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, [onClose]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const fd = new FormData(e.currentTarget);

    const nationality = fd.get('nationality') as string;
    const position = fd.get('position') as string || jobTitle || 'General';

    fd.set('location', nationality || 'Not specified');
    fd.set('skills', JSON.stringify([position]));
    fd.set('experience_years', '0');

    try {
      const res = await fetch(`${PUBLIC_API_BASE}/applicants/`, {
        method: 'POST',
        body: fd
      });

      if (!res.ok) {
        let msg = `Error ${res.status}`;
        try { const errData = await res.json(); msg = errData.detail || msg; } catch { /* noop */ }
        throw new Error(msg);
      }

      try {
        const data = await res.json();
        if (data && data.message) setApiMessage(data.message);
      } catch { /* noop */ }

      setDone(true);
    } catch (err) {
      setError((err as Error).message || 'Failed to submit application.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay open" style={style} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>✕</button>

        {done ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
            <h2 className="modal-title">{t.applyForm.successTitle}</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '.5rem', lineHeight: 1.6 }}>{apiMessage || t.applyForm.successMsg}</p>
            <button className="btn btn-primary" style={{ marginTop: '2rem' }} onClick={onClose}>{t.common.close}</button>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: '1.75rem' }}>
              <h2 className="modal-title">{jobTitle ? `${t.applyForm.title}: ${jobTitle}` : t.applyForm.generalTitle}</h2>
              <p className="modal-subtitle">{t.applyForm.subtitle}</p>
            </div>

            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <FG label={t.applyForm.name} req>
                  <input name="name" type="text" required placeholder={t.applyForm.namePlaceholder} className="form-input" />
                </FG>
                <FG label={t.applyForm.nationality} req>
                  <input name="nationality" type="text" required placeholder={t.applyForm.nationalityPlaceholder} className="form-input" />
                </FG>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <FG label={t.applyForm.dob} req>
                  <input name="dob" type="text" required placeholder={t.applyForm.dobPlaceholder} className="form-input" />
                </FG>
                <FG label={t.applyForm.phone}>
                  <input name="phone" type="tel" placeholder={t.applyForm.phonePlaceholder} className="form-input" />
                </FG>
              </div>

              <FG label={t.applyForm.email} req>
                <input name="email" type="email" required placeholder={t.applyForm.emailPlaceholder} className="form-input" />
              </FG>

              <FG label={t.applyForm.position}>
                <select name="position" className="form-select" defaultValue={jobTitle || ''}>
                  <option value="">{t.applyForm.positionPlaceholder}</option>
                  <option>Forklift Driver / Gabelstaplerfahrer</option>
                  <option>Warehouse Worker / Lagerarbeiter</option>
                  <option>Production Worker / Produktionshelfer</option>
                  <option>Truck Driver CE / LKW-Fahrer CE</option>
                  <option>Parcel Sorting / Paketsortierung</option>
                  <option>Quality Inspector / Qualitätsprüfer</option>
                  <option>Other / Sonstiges</option>
                </select>
              </FG>

              <FG label={t.applyForm.cv}>
                <div className="file-upload-area">
                  <input type="file" name="cv" accept=".pdf" onChange={e => setFileName(e.target.files?.[0]?.name || '')} />
                  <div style={{ fontSize: '2.5rem', marginBottom: '.75rem' }}>📄</div>
                  {fileName
                    ? <p style={{ fontSize: '.875rem', fontWeight: 600, color: 'var(--color-primary)' }}>{fileName}</p>
                    : <>
                      <p style={{ fontSize: '.875rem', color: 'var(--color-text-secondary)' }}>
                        <strong style={{ color: 'var(--color-primary)' }}>{t.applyForm.cvDrag}</strong>
                      </p>
                      <p style={{ fontSize: '.75rem', color: 'var(--color-text-muted)', marginTop: '.25rem' }}>{t.applyForm.cvHint}</p>
                    </>
                  }
                </div>
              </FG>

              {error && (
                <div className="admin-alert admin-alert-error" style={{ marginBottom: '.5rem', padding: '.75rem' }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                  {error}
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading} style={{ marginTop: '.25rem' }}>
                {loading ? (
                  <><span className="admin-spinner" /> Submitting...</>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    {t.applyForm.submit}
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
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
