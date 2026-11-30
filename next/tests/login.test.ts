import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

const calls: { email: string; password: string }[] = [];
let answer: { error: { message: string } | null } = { error: null };

describe('teacher sign-in (email + password)', () => {
  beforeAll(() => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.supabase.co');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', 'pk');
    vi.stubEnv('SUPABASE_SECRET_KEY', 'sk');
    vi.stubEnv('TEACHER_EMAIL', 'Teacher@Example.com');
    vi.resetModules();
    vi.doMock('next/navigation', () => ({ redirect: (to: string) => { throw Object.assign(new Error('REDIRECT'), { to }); } }));
    vi.doMock('@/lib/auth', () => ({
      authClient: async () => ({ auth: { signInWithPassword: async (a: { email: string; password: string }) => { calls.push(a); return answer; } } }),
    }));
  });
  afterAll(() => { vi.unstubAllEnvs(); vi.doUnmock('next/navigation'); vi.doUnmock('@/lib/auth'); vi.resetModules(); });

  const form = (email: string, password: string) => { const f = new FormData(); f.set('email', email); f.set('password', password); return f; };
  const start = { email: '', message: '' };

  it('right email + password → master page', async () => {
    const { login } = await import('@/app/login/actions');
    answer = { error: null };
    await expect(login(start, form(' teacher@example.COM ', 'secret'))).rejects.toMatchObject({ to: '/teacher' });
    expect(calls.at(-1)).toEqual({ email: 'teacher@example.com', password: 'secret' });
  });

  it('wrong password and other emails get the same message; other emails never reach Supabase', async () => {
    const { login } = await import('@/app/login/actions');
    answer = { error: { message: 'Invalid login credentials' } };
    const a = await login(start, form('teacher@example.com', 'nope'));
    const n = calls.length;
    const b = await login(start, form('student@example.com', 'x'));
    expect(a.message).toBe('Wrong email or password.');
    expect(b.message).toBe(a.message);
    expect(calls.length).toBe(n);
  });

  it('too many tries', async () => {
    const { login } = await import('@/app/login/actions');
    answer = { error: { message: 'Request rate limit reached' } };
    expect((await login(start, form('teacher@example.com', 'x'))).message).toMatch(/Too many tries/);
  });
});
