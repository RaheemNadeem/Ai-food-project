'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { isStaffAuthed, setStaffAuthed } from '@/lib/orders';

export default function StaffLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isStaffAuthed()) router.replace('/staff/orders');
  }, [router]);

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-2xl font-semibold tracking-tight">Staff Login</h1>
        <p className="mt-1 text-sm text-zinc-600">Demo login: password is <span className="font-mono">admin</span>.</p>
      </section>

      <div className="card p-6 max-w-lg">
        <label className="grid gap-1">
          <span className="text-sm font-medium">Password</span>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </label>
        {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
        <div className="mt-4 flex items-center gap-2">
          <button
            className="btn-primary"
            type="button"
            onClick={() => {
              setError(null);
              if (password !== 'admin') {
                setError('Invalid password.');
                return;
              }
              setStaffAuthed(true);
              router.push('/staff/orders');
            }}
          >
            Sign in
          </button>
          <Link href="/" className="btn-ghost">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
}
