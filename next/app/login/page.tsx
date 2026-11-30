'use client';

import { useActionState, useEffect, useState } from 'react';
import { login, type LoginState } from './actions';

const start: LoginState = { step: 'email', email: '', message: '', error: false };

const box: React.CSSProperties = { maxWidth: 460, margin: '48px auto', padding: '26px 24px', background: '#fff', borderTop: '7px solid #db2777', borderRadius: 20, boxShadow: '0 6px 24px rgba(194,65,12,.12)' };
const input: React.CSSProperties = { font: 'inherit', fontSize: 18, width: '100%', boxSizing: 'border-box', padding: '12px 14px', border: '2px solid #e9a8cf', borderRadius: 12, margin: '6px 0 14px' };
const button: React.CSSProperties = { font: 'inherit', fontWeight: 700, fontSize: 17, width: '100%', padding: 12, border: 0, borderRadius: 999, background: 'linear-gradient(90deg,#db2777,#7c3aed)', color: '#fff', cursor: 'pointer' };
const note = (error: boolean): React.CSSProperties => ({ marginBottom: 0, padding: '10px 12px', borderRadius: 12, background: error ? '#fef3c7' : '#dcfce7', color: error ? '#92400e' : '#166534' });

export default function Login() {
  const [s, action, busy] = useActionState(login, start);
  const [failed, setFailed] = useState(false);
  useEffect(() => { setFailed(new URLSearchParams(location.search).has('failed')); }, []);

  return (
    <main style={{ padding: '0 16px' }}>
      <div style={box}>
        <div style={{ fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase', fontWeight: 700, color: '#c2410c' }}>Master page</div>
        <h1 style={{ margin: '4px 0 18px', fontSize: 30 }}>🔒 Teacher sign-in</h1>
        {s.step === 'sent' ? (
          <>
            <p style={{ marginTop: 0 }}>📧 A sign-in link was sent to <b>{s.email}</b>.</p>
            <ol style={{ paddingLeft: 22, margin: '0 0 16px' }}>
              <li>Open the email and tap <b>Sign in</b>.</li>
              <li>Open it in the <b>same browser</b> as this page (on a phone: Chrome, not inside the Gmail app).</li>
            </ol>
            <form action={action}>
              <input type="hidden" name="email" value={s.email} />
              <button disabled={busy} style={{ ...button, background: '#fff', color: '#7c3aed', border: '2px solid #c4b5fd' }}>{busy ? '⏳ Sending…' : '🔁 Send the link again'}</button>
            </form>
            <p style={{ fontSize: 14, color: '#7a5b4e', marginBottom: 0 }}>No email after 2 minutes? Check Spam. Only about 2 emails per hour can be sent, so wait before trying again.</p>
          </>
        ) : (
          <form action={action}>
            <label htmlFor="email">Your email</label>
            <input id="email" name="email" type="email" autoComplete="email" required defaultValue={s.email} style={input} />
            <button disabled={busy} style={button}>{busy ? '⏳ Sending…' : '📧 Send me a sign-in link'}</button>
          </form>
        )}
        {failed && s.step === 'email' && !s.message && (
          <p role="status" style={note(true)}>That link didn&apos;t work: it may be old, already used, or opened in another browser. Send a new one.</p>
        )}
        {s.message && <p role="status" style={note(s.error)}>{s.message}</p>}
      </div>
    </main>
  );
}
