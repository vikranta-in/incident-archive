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
    <form action={login} className="mx-auto mt-20 max-w-sm space-y-3">
      <h1 className="text-xl font-semibold">Admin login</h1>
      <input type="password" name="password" required className="w-full rounded border p-2" placeholder="Password" />
      {sp.error && <p className="text-sm text-red-600">Incorrect password.</p>}
      <button className="w-full rounded bg-stone-900 p-2 text-white">Sign in</button>
    </form>
  );
}
