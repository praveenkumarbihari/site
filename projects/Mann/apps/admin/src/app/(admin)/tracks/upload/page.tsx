'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

type Artist = { id: string; artistName: string };

export default function UploadTrackPage() {
  const router = useRouter();
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [form, setForm] = useState({
    artistId: '',
    title: '',
    genre: 'Indie Pop',
    language: 'Hindi',
    creationType: 'HUMAN',
    publish: true,
  });
  const [audioFile, setAudioFile] = useState<File | null>(null);

  useEffect(() => {
    api.artists().then((list) => {
      setArtists(list);
      if (list.length > 0) setForm((f) => ({ ...f, artistId: list[0].id }));
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!audioFile) {
      setError('Please select an audio file');
      return;
    }
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const fd = new FormData();
      fd.append('audio', audioFile);
      fd.append('artistId', form.artistId);
      fd.append('title', form.title);
      fd.append('genre', form.genre);
      fd.append('language', form.language);
      fd.append('creationType', form.creationType);
      fd.append('rightsDeclaration', 'true');
      fd.append('publish', form.publish ? 'true' : 'false');

      const track = await api.uploadTrack(fd) as { title: string };
      setSuccess(`"${track.title}" uploaded successfully!`);
      setTimeout(() => router.push('/tracks'), 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl">
      <Link href="/tracks" className="text-sm text-white/50 hover:text-white">
        ← Back to tracks
      </Link>
      <h1 className="mt-4 text-2xl font-bold">Upload Song</h1>
      <p className="text-sm text-white/50">MP3 or AAC, max 50 MB</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label className="mb-1.5 block text-xs text-white/50">Artist *</label>
          <select
            value={form.artistId}
            onChange={(e) => setForm({ ...form, artistId: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-mann-card px-4 py-2.5 text-sm focus:border-mann-orange focus:outline-none"
            required
          >
            {artists.map((a) => (
              <option key={a.id} value={a.id}>
                {a.artistName}
              </option>
            ))}
          </select>
          {artists.length === 0 && (
            <p className="mt-1 text-xs text-yellow-400">
              No artists yet.{' '}
              <Link href="/artists" className="underline">
                Create one first
              </Link>
            </p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-white/50">Title *</label>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-mann-card px-4 py-2.5 text-sm focus:border-mann-orange focus:outline-none"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-xs text-white/50">Genre</label>
            <input
              value={form.genre}
              onChange={(e) => setForm({ ...form, genre: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-mann-card px-4 py-2.5 text-sm focus:border-mann-orange focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-white/50">Language</label>
            <input
              value={form.language}
              onChange={(e) => setForm({ ...form, language: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-mann-card px-4 py-2.5 text-sm focus:border-mann-orange focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-white/50">Creation type</label>
          <select
            value={form.creationType}
            onChange={(e) => setForm({ ...form, creationType: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-mann-card px-4 py-2.5 text-sm"
          >
            <option value="HUMAN">Human</option>
            <option value="AI">AI</option>
            <option value="HYBRID">Hybrid</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-white/50">Audio file *</label>
          <input
            type="file"
            accept="audio/mpeg,audio/mp3,audio/aac,audio/mp4"
            onChange={(e) => setAudioFile(e.target.files?.[0] ?? null)}
            className="w-full text-sm text-white/60 file:mr-4 file:rounded-lg file:border-0 file:bg-mann-orange file:px-4 file:py-2 file:text-sm file:font-medium file:text-white"
            required
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-white/70">
          <input
            type="checkbox"
            checked={form.publish}
            onChange={(e) => setForm({ ...form, publish: e.target.checked })}
            className="rounded"
          />
          Publish immediately after upload
        </label>

        {error && <p className="text-sm text-red-400">{error}</p>}
        {success && <p className="text-sm text-green-400">{success}</p>}

        <button
          type="submit"
          disabled={loading || artists.length === 0}
          className="w-full rounded-lg bg-mann-orange py-3 text-sm font-semibold hover:bg-orange-600 disabled:opacity-50"
        >
          {loading ? 'Uploading...' : 'Upload & Publish'}
        </button>
      </form>
    </div>
  );
}
