'use client';

import { useState } from 'react';
import { Button } from './Button';

export function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes('@')) {
      setStatus('error');
      return;
    }
    // TODO: connect to backend or email service
    setStatus('success');
    setEmail('');
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setStatus('idle');
          }}
          placeholder="you@email.com"
          className="flex-1 rounded-full border border-white/20 bg-mann-surface px-5 py-3 text-white placeholder:text-white/40 focus:border-mann-primary focus:outline-none"
          required
        />
        <Button type="submit" className="whitespace-nowrap px-6">
          Join waitlist
        </Button>
      </div>
      {status === 'success' && (
        <p className="mt-3 text-sm text-green-400">You&apos;re on the list! We&apos;ll be in touch.</p>
      )}
      {status === 'error' && (
        <p className="mt-3 text-sm text-red-400">Please enter a valid email address.</p>
      )}
    </form>
  );
}
