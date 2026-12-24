import {
  AdminUser,
  BannerItem,
  CompanyContentResponse,
  EcosystemContentResponse,
  EnquiryRecord,
  EnquiryStatus,
  EnquiryStatusOption,
  HomeContentResponse,
  PostMediaItem,
  SiteSettings,
} from '../types';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const TOKEN_KEY = 'winsteps_admin_token';

/**
 * Resolves backend-hosted /uploads paths against VITE_API_BASE_URL when configured,
 * while preserving frontend-local /assets paths and external URLs.
 */
export function resolveAssetUrl(url?: string | null): string {
  if (!url) return '';
  if (url.startsWith('/uploads/') && API_BASE) {
    return `${API_BASE}${url}`;
  }
  return url;
}

export function getAdminToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAdminToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, options: RequestInit = {}, withAuth = false): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (!(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (withAuth) {
    const token = getAdminToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const contentType = res.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');

  // Guard against SPA rewrite fallbacks (e.g. Vercel returning HTTP 200 text/html for /api/*)
  if (!isJson) {
    const error = new Error('API returned a non-JSON response.') as Error & {
      status?: number;
      fields?: Record<string, string>;
    };
    error.status = res.status;
    throw error;
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await res.json()) as Record<string, unknown>;
  } catch {
    const error = new Error('Invalid JSON response from API.') as Error & {
      status?: number;
      fields?: Record<string, string>;
    };
    error.status = res.status;
    throw error;
  }

  if (!res.ok) {
    const error = new Error((payload?.error as string) || 'Request failed.') as Error & {
      status?: number;
      fields?: Record<string, string>;
    };
    error.status = res.status;
    error.fields = payload?.fields as Record<string, string> | undefined;
    throw error;
  }

  return payload as T;
}

export const publicApi = {
  getHomeContent: () => request<HomeContentResponse>('/api/content/home'),
  getCompanyContent: () => request<CompanyContentResponse>('/api/content/company'),
  getEcosystemContent: () => request<EcosystemContentResponse>('/api/content/ecosystem'),
  getPublicSettings: () => request<{ settings: SiteSettings }>('/api/settings/public'),
  submitEnquiry: (body: Record<string, unknown>) =>
    request<{ id: number; status: string; message: string }>('/api/enquiries', {
      method: 'POST',
      body: JSON.stringify(body),
    }),
};

export const adminApi = {
  login: (email: string, password: string) =>
    request<{ token: string; admin: AdminUser }>('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => request<{ admin: AdminUser }>('/api/admin/me', {}, true),

  // Enquiries
  getEnquiries: (status?: string, search?: string) => {
    const params = new URLSearchParams();
    if (status && status !== 'all') params.set('status', status);
    if (search) params.set('search', search);
    const qs = params.toString();
    return request<{
      enquiries: EnquiryRecord[];
      allowed_statuses?: string[];
      status_options?: EnquiryStatusOption[];
    }>(`/api/admin/enquiries${qs ? `?${qs}` : ''}`, {}, true);
  },
  updateEnquiryStatus: (id: number, status: EnquiryStatus) =>
    request<{ enquiry: EnquiryRecord }>(
      `/api/admin/enquiries/${id}/status`,
      {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      },
      true
    ),

  // Banners
  getBanners: () => request<{ banners: BannerItem[] }>('/api/admin/banners', {}, true),
  createBanner: (formData: FormData) =>
    request<{ banner: BannerItem }>('/api/admin/banners', { method: 'POST', body: formData }, true),
  updateBanner: (id: number, formData: FormData) =>
    request<{ banner: BannerItem }>(`/api/admin/banners/${id}`, { method: 'PUT', body: formData }, true),
  deleteBanner: (id: number) =>
    request<{ deleted: boolean }>(`/api/admin/banners/${id}`, { method: 'DELETE' }, true),

  // Posts & Media
  getPosts: (category?: string) => {
    const qs = category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : '';
    return request<{ posts: PostMediaItem[] }>(`/api/admin/posts${qs}`, {}, true);
  },
  createPost: (formData: FormData) =>
    request<{ post: PostMediaItem }>('/api/admin/posts', { method: 'POST', body: formData }, true),
  updatePost: (id: number, formData: FormData) =>
    request<{ post: PostMediaItem }>(`/api/admin/posts/${id}`, { method: 'PUT', body: formData }, true),
  deletePost: (id: number) =>
    request<{ deleted: boolean }>(`/api/admin/posts/${id}`, { method: 'DELETE' }, true),

  // Settings
  getSettings: () => request<{ settings: SiteSettings }>('/api/admin/settings', {}, true),
  updateSettings: (payload: FormData | Record<string, unknown>) =>
    request<{ settings: SiteSettings }>(
      '/api/admin/settings',
      {
        method: 'PUT',
        body: payload instanceof FormData ? payload : JSON.stringify(payload),
      },
      true
    ),
};
