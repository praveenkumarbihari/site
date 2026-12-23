'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type ArtistRow = {
  id: string;
  artistName: string;
  bio: string;
  location: string | null;
  trackCount: number;
  userEmail: string | null;
};

export default function ArtistsPage() {
  const [artists, setArtists] = useState<ArtistRow[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    artistName: '',
    email: '',
    password: '',
    name: '',
    bio: '',
    location: '',
  });
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    try {
      setArtists(await api.artists());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      await api.createArtist({
        artistName: form.artistName,
        email: form.email,
        password: form.password,
        name: form.name || form.artistName,
        bio: form.bio,
        location: form.location || undefined,
        genres: ['Indie Pop'],
        languages: ['Hindi'],
      });
      setShowForm(false);
      setForm({ artistName: '', email: '', password: '', name: '', bio: '', location: '' });
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create artist');
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Artists</h1>
          <p className="text-sm text-white/50">Manage creator profiles</p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="rounded-lg bg-mann-orange px-4 py-2 text-sm font-semibold"
        >
          {showForm ? 'Cancel' : 'Add Artist'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="mt-6 rounded-xl border border-mann-border bg-mann-card p-6"
        >
          <h2 className="font-semibold">New artist account</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Artist name *"
              value={form.artistName}
              onChange={(e) => setForm({ ...form, artistName: e.target.value })}
              className="rounded-lg border border-white/10 bg-mann-dark px-4 py-2 text-sm"
              required
            />
            <input
              placeholder="Display name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-lg border border-white/10 bg-mann-dark px-4 py-2 text-sm"
            />
            <input
              type="email"
              placeholder="Email *"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-lg border border-white/10 bg-mann-dark px-4 py-2 text-sm"
              required
            />
            <input
              type="password"
              placeholder="Password * (min 6 chars)"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="rounded-lg border border-white/10 bg-mann-dark px-4 py-2 text-sm"
              required
              minLength={6}
            />
            <input
              placeholder="Location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="rounded-lg border border-white/10 bg-mann-dark px-4 py-2 text-sm"
            />
            <input
              placeholder="Bio"
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="rounded-lg border border-white/10 bg-mann-dark px-4 py-2 text-sm"
            />
          </div>
          {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
          <button type="submit" className="mt-4 rounded-lg bg-mann-orange px-6 py-2 text-sm font-medium">
            Create Artist
          </button>
        </form>
      )}

      <div className="mt-6 overflow-x-auto rounded-xl border border-mann-border">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-mann-border bg-mann-surface text-white/50">
            <tr>
              <th className="px-4 py-3 font-medium">Artist</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Location</th>
              <th className="px-4 py-3 font-medium">Tracks</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-white/40">
                  Loading...
                </td>
              </tr>
            ) : artists.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-white/40">
                  No artists yet
                </td>
              </tr>
            ) : (
              artists.map((artist) => (
                <tr key={artist.id} className="border-b border-mann-border/50">
                  <td className="px-4 py-3 font-medium">{artist.artistName}</td>
                  <td className="px-4 py-3 text-white/60">{artist.userEmail ?? '—'}</td>
                  <td className="px-4 py-3 text-white/50">{artist.location ?? '—'}</td>
                  <td className="px-4 py-3">{artist.trackCount}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
