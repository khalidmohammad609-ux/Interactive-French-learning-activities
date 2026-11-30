import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

const calls: { email: string; options: { emailRedirectTo?: string } }[] = [];

describe('teacher sign-in', () => {
  beforeAll(() => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.supabase.co');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', 'pk');
    vi.stubEnv('SUPABASE_SECRET_KEY', 'sk');
    vi.stubEnv('TEACHER_EMAIL', 'Teacher@Example.com');
    vi.resetModules();
    vi.doMock('next/headers', () => ({
      headers: async () => new Headers({ host: 'rru-french.vercel.app', 'x-forwarded-proto': 'https' }),
      cookies: async () => ({ getAll: () => [], set: () => {} }),
    }));
    vi.doMock('@/lib/auth', () => ({
      authClient: async () => ({ auth: { signInWithOtp: async (a: { email: string; options: object }) => { calls.push(a as never); return { error: null }; } } }),
    }));
  });
  afterAll(() => { vi.unstubAllEnvs(); vi.doUnmock('next/headers'); vi.doUnmock('@/lib/auth'); vi.resetModules(); });

  const form = (email: string) => { const f = new FormData(); f.set('email', email); return f; };
  const start = { step: 'email' as const, email: '', message: '', error: false };

  it('sends the link to /auth/callback on this site (not to the student page)', async () => {
    const { login } = await import('@/app/login/actions');
    const s = await login(start, form(' teacher@example.COM '));
    expect(s.step).toBe('sent');
    expect(calls[0].email).toBe('teacher@example.com');
    expect(calls[0].options.emailRedirectTo).toBe('https://rru-french.vercel.app/auth/callback');
  });

  it('sends nothing to other addresses', async () => {
    const { login } = await import('@/app/login/actions');
    const n = calls.length;
    const s = await login(start, form('student@example.com'));
    expect(s.error).toBe(true);
    expect(calls.length).toBe(n);
  });
});
