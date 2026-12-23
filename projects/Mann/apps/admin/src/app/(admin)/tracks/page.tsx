'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type TrackRow = {
  id: string;
  title: string;
  artistName: string;
  genre: string;
  language: string;
  status?: string;
  publishedAt: string | null;
  durationSeconds: number;
};

export default function TracksPage() {
  const [tracks, setTracks] = useState<TrackRow[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const data = await api.tracks();
      setTracks(data.items);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function publish(id: string) {
    await api.publishTrack(id);
    load();
  }

  async function unpublish(id: string) {
    await api.unpublishTrack(id);
    load();
  }

  async function remove(id: string) {
    if (!confirm('Delete this track permanently?')) return;
    await api.deleteTrack(id);
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Tracks</h1>
          <p className="text-sm text-white/50">Manage catalogue and publishing</p>
        </div>
        <Link
          href="/tracks/upload"
          className="rounded-lg bg-mann-orange px-4 py-2 text-sm font-semibold hover:bg-orange-600"
        >
          Upload Song
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-mann-border">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-mann-border bg-mann-surface text-white/50">
            <tr>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Artist</th>
              <th className="px-4 py-3 font-medium">Genre</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Duration</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-white/40">
                  Loading...
                </td>
              </tr>
            ) : tracks.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-white/40">
                  No tracks yet.{' '}
                  <Link href="/tracks/upload" className="text-mann-orange hover:underline">
                    Upload one
                  </Link>
                </td>
              </tr>
            ) : (
              tracks.map((track) => (
                <tr key={track.id} className="border-b border-mann-border/50 hover:bg-white/[0.02]">
                  <td className="px-4 py-3 font-medium">{track.title}</td>
                  <td className="px-4 py-3 text-white/60">{track.artistName}</td>
                  <td className="px-4 py-3 text-white/50">{track.genre}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        track.status === 'published'
                          ? 'bg-green-500/15 text-green-400'
                          : 'bg-yellow-500/15 text-yellow-400'
                      }`}
                    >
                      {track.status ?? 'draft'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-white/50">
                    {Math.floor(track.durationSeconds / 60)}:
                    {(track.durationSeconds % 60).toString().padStart(2, '0')}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      {track.status !== 'published' ? (
                        <button
                          type="button"
                          onClick={() => publish(track.id)}
                          className="text-xs text-green-400 hover:underline"
                        >
                          Publish
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => unpublish(track.id)}
                          className="text-xs text-yellow-400 hover:underline"
                        >
                          Unpublish
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => remove(track.id)}
                        className="text-xs text-red-400 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
