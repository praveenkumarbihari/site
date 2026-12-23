import { getToken, clearAuth } from './auth';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: { code: string; message: string };
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  if (token) headers.Authorization = `Bearer ${token}`;
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const json = (await res.json()) as ApiResponse<T>;

  if (res.status === 401) {
    clearAuth();
    if (typeof window !== 'undefined') window.location.href = '/login';
    throw new Error('Session expired');
  }

  if (!json.success) {
    throw new Error(json.error?.message ?? 'Request failed');
  }

  return json.data as T;
}

export const api = {
  login: (email: string, password: string) =>
    request<{ token: string; user: { id: string; email: string; name: string; role: string } }>(
      '/auth/login',
      { method: 'POST', body: JSON.stringify({ email, password }) },
    ),

  me: () => request<{ id: string; email: string; name: string; role: string }>('/auth/me'),

  dashboard: () =>
    request<{
      users: number;
      artists: number;
      tracks: number;
      publishedTracks: number;
      listenEvents: number;
      totalPlays: number;
    }>('/admin/dashboard'),

  users: (page = 1, search?: string) =>
    request<{
      items: Array<{
        id: string;
        email: string;
        name: string;
        role: string;
        isActive: boolean;
        createdAt: string;
        artist: { id: string; artistName: string } | null;
      }>;
      total: number;
    }>(`/admin/users?page=${page}${search ? `&search=${encodeURIComponent(search)}` : ''}`),

  updateUser: (id: string, data: Record<string, unknown>) =>
    request(`/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),

  createUser: (data: { email: string; name: string; password: string; role?: string }) =>
    request('/admin/users', { method: 'POST', body: JSON.stringify(data) }),

  artists: () =>
    request<
      Array<{
        id: string;
        artistName: string;
        bio: string;
        location: string | null;
        trackCount: number;
        userEmail: string | null;
      }>
    >('/admin/artists'),

  createArtist: (data: Record<string, unknown>) =>
    request('/admin/artists', { method: 'POST', body: JSON.stringify(data) }),

  tracks: (page = 1, status?: string) =>
    request<{
      items: Array<{
        id: string;
        title: string;
        artistName: string;
        genre: string;
        language: string;
        status?: string;
        publishedAt: string | null;
        durationSeconds: number;
      }>;
      total: number;
    }>(`/admin/tracks?page=${page}${status ? `&status=${status}` : ''}`),

  publishTrack: (id: string) =>
    request(`/admin/tracks/${id}/publish`, { method: 'POST' }),

  unpublishTrack: (id: string) =>
    request(`/admin/tracks/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'unpublished' }),
    }),

  deleteTrack: (id: string) =>
    request(`/admin/tracks/${id}`, { method: 'DELETE' }),

  uploadTrack: (formData: FormData) =>
    request('/admin/tracks/upload', { method: 'POST', body: formData }),
};
