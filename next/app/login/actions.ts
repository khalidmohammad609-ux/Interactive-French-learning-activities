'use server';

import { redirect } from 'next/navigation';
import { authClient } from '@/lib/auth';
import { env, configured } from '@/lib/env';

export type LoginState = { email: string; message: string };

/** Email + password. The teacher's user is created once in Supabase (Authentication → Users → Add user). */
export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get('email') || '').trim().toLowerCase();
  const password = String(form.get('password') || '');
  if (!configured()) return { email, message: 'Sign-in is not set up yet (Supabase settings missing in Vercel).' };
  if (!email.includes('@') || !password) return { email, message: 'Please type your email and password.' };
  // Same message for a wrong email or a wrong password, so nobody can guess which one is right.
  const wrong = { email, message: 'Wrong email or password.' };
  if (email !== env.teacherEmail) return wrong;
  const { error } = await (await authClient()).auth.signInWithPassword({ email, password });
  if (error) return /rate|too many/i.test(error.message) ? { email, message: 'Too many tries. Wait a few minutes and try again.' } : wrong;
  redirect('/teacher');
}
