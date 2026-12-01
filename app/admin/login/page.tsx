import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { COOKIE, makeToken } from '@/lib/auth';

async function login(formData: FormData) {
  'use server';
  if (formData.get('password') !== process.env.ADMIN_PASSWORD) redirect('/admin/login?error=1');
  (await cookies()).set(COOKIE, await makeToken(), {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 7 * 24 * 3600,
  });
  redirect('/admin');
}

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const sp = await searchParams;
  return (
    <form action={login} className="panel fade-up mx-auto mt-40 max-w-sm space-y-4 p-8">
      <h1 className="text-xl font-bold">Admin login</h1>
      <input type="password" name="password" required className="field" placeholder="Password" />
      {sp.error && <p className="text-sm text-fg underline">Incorrect password.</p>}
      <button className="btn w-full justify-center">Sign in</button>
    </form>
  );
}
