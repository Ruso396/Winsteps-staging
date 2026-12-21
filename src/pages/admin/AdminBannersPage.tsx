import { FormEvent, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { SeoHead } from '../../components/common/SeoHead';
import { adminApi, resolveAssetUrl } from '../../services/api';
import { validateUploadFile } from '../../utils/fileValidation';
import { BannerItem } from '../../types';

interface BannerFormState {
  id: number | null;
  page_key: string;
  section_key: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cta_label: string;
  cta_link: string;
  image_url: string;
  alt_text: string;
  is_active: boolean;
}

const EMPTY_FORM: BannerFormState = {
  id: null,
  page_key: 'home',
  section_key: 'hero',
  eyebrow: '',
  title: '',
  subtitle: '',
  cta_label: '',
  cta_link: '/contact',
  image_url: '',
  alt_text: '',
  is_active: true,
};

export function AdminBannersPage() {
  const [banners, setBanners] = useState<BannerItem[]>([]);
  const [form, setForm] = useState<BannerFormState>(EMPTY_FORM);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>('');
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadBanners = async () => {
    setLoading(true);
    try {
      const res = await adminApi.getBanners();
      setBanners(res.banners);
    } catch (err) {
      setFeedback({ type: 'error', text: (err as Error).message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBanners();
  }, []);

  const handleEdit = (banner: BannerItem) => {
    setForm({
      id: banner.id,
      page_key: banner.page_key,
      section_key: banner.section_key,
      eyebrow: banner.eyebrow || '',
      title: banner.title,
      subtitle: banner.subtitle || '',
      cta_label: banner.cta_label || '',
      cta_link: banner.cta_link || '',
      image_url: banner.image_url || '',
      alt_text: banner.alt_text || '',
      is_active: banner.is_active === 1,
    });
    setImageFile(null);
    setFileError('');
    setPreviewUrl(resolveAssetUrl(banner.image_url));
    setFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setImageFile(null);
    setFileError('');
    setPreviewUrl('');
  };

  const handleFileChange = (input: HTMLInputElement) => {
    const file = input.files?.[0] || null;
    if (!file) {
      setImageFile(null);
      setFileError('');
      setPreviewUrl(form.image_url);
      return;
    }

    const validationError = validateUploadFile(file, 'image');
    if (validationError) {
      setImageFile(null);
      setFileError(validationError);
      setPreviewUrl(form.image_url);
      input.value = '';
      return;
    }

    setFileError('');
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (imageFile) {
      const validationError = validateUploadFile(imageFile, 'image');
      if (validationError) {
        setFileError(validationError);
        setFeedback({ type: 'error', text: validationError });
        return;
      }
    }

    setSaving(true);

    try {
      const fd = new FormData();
      fd.append('page_key', form.page_key.trim());
      fd.append('section_key', form.section_key.trim());
      fd.append('eyebrow', form.eyebrow.trim());
      fd.append('title', form.title.trim());
      fd.append('subtitle', form.subtitle.trim());
      fd.append('cta_label', form.cta_label.trim());
      fd.append('cta_link', form.cta_link.trim());
      fd.append('image_url', form.image_url.trim());
      fd.append('alt_text', form.alt_text.trim());
      fd.append('is_active', form.is_active ? '1' : '0');
      if (imageFile) {
        fd.append('image', imageFile);
      }

      if (form.id) {
        await adminApi.updateBanner(form.id, fd);
        setFeedback({ type: 'success', text: 'Banner updated successfully.' });
      } else {
        await adminApi.createBanner(fd);
        setFeedback({ type: 'success', text: 'Banner created successfully.' });
      }

      resetForm();
      await loadBanners();
    } catch (err) {
      setFeedback({ type: 'error', text: (err as Error).message });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this banner record?')) return;
    try {
      await adminApi.deleteBanner(id);
      setFeedback({ type: 'success', text: 'Banner deleted.' });
      if (form.id === id) resetForm();
      await loadBanners();
    } catch (err) {
      setFeedback({ type: 'error', text: (err as Error).message });
    }
  };

  return (
    <AdminLayout
      title="Banners & Hero Images"
      subtitle="Manage page hero headlines, CTAs and section imagery across Home, Company, Ecosystem and Contact."
    >
      <SeoHead
        title="Banners & Images | WINSTEPS CMS"
        description="Manage WINSTEPS site banners and hero imagery."
        canonicalPath="/admin/banners"
        noIndex
      />

      <div className="space-y-8">
        {feedback && (
          <div
            role="status"
            className={`rounded-xl p-4 flex items-center gap-2.5 text-sm border ${
              feedback.type === 'success'
                ? 'bg-teal-soft border-teal-accessible/30 text-navy'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-teal-accessible shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Create / Edit Banner Form */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-heading text-lg font-bold text-navy">
              {form.id ? `Edit Banner #${form.id}` : 'Add New Banner'}
            </h2>
            {form.id && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-teal-accessible hover:underline"
              >
                Cancel edit &amp; create new
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="banner-page-key" className="block text-xs font-semibold text-navy mb-1">
                    Page Key *
                  </label>
                  <select
                    id="banner-page-key"
                    value={form.page_key}
                    onChange={(e) => setForm({ ...form, page_key: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    <option value="home">home</option>
                    <option value="company">company</option>
                    <option value="ecosystem">ecosystem</option>
                    <option value="contact">contact</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="banner-section-key" className="block text-xs font-semibold text-navy mb-1">
                    Section Key *
                  </label>
                  <input
                    id="banner-section-key"
                    type="text"
                    required
                    value={form.section_key}
                    onChange={(e) => setForm({ ...form, section_key: e.target.value })}
                    placeholder="e.g. hero, discovery_cta"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="banner-eyebrow" className="block text-xs font-semibold text-navy mb-1">
                    Eyebrow Label
                  </label>
                  <input
                    id="banner-eyebrow"
                    type="text"
                    value={form.eyebrow}
                    onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="banner-title" className="block text-xs font-semibold text-navy mb-1">
                    Headline Title *
                  </label>
                  <input
                    id="banner-title"
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="banner-subtitle" className="block text-xs font-semibold text-navy mb-1">
                  Subtitle / Summary Copy
                </label>
                <textarea
                  id="banner-subtitle"
                  rows={3}
                  value={form.subtitle}
                  onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="banner-cta-label" className="block text-xs font-semibold text-navy mb-1">
                    CTA Button Label
                  </label>
                  <input
                    id="banner-cta-label"
                    type="text"
                    value={form.cta_label}
                    onChange={(e) => setForm({ ...form, cta_label: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="banner-cta-link" className="block text-xs font-semibold text-navy mb-1">
                    CTA Link Route
                  </label>
                  <input
                    id="banner-cta-link"
                    type="text"
                    value={form.cta_link}
                    onChange={(e) => setForm({ ...form, cta_link: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="banner-image-url" className="block text-xs font-semibold text-navy mb-1">
                    Image URL (or upload file on right)
                  </label>
                  <input
                    id="banner-image-url"
                    type="text"
                    value={form.image_url}
                    onChange={(e) => {
                      setForm({ ...form, image_url: e.target.value });
                      if (!imageFile) setPreviewUrl(e.target.value);
                    }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="banner-alt" className="block text-xs font-semibold text-navy mb-1">
                    Meaningful Alt Text
                  </label>
                  <input
                    id="banner-alt"
                    type="text"
                    value={form.alt_text}
                    onChange={(e) => setForm({ ...form, alt_text: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-sm font-medium text-navy cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  className="h-4 w-4 rounded border-slate-300 text-teal-accessible"
                />
                <span>Active on public site</span>
              </label>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-teal-accessible disabled:opacity-60 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>{saving ? 'Saving...' : form.id ? 'Save Banner Changes' : 'Create Banner'}</span>
                </button>
              </div>
            </div>

            {/* Image Upload & Live Preview */}
            <div className="lg:col-span-4 space-y-3">
              <label htmlFor="banner-image-file" className="block text-xs font-semibold text-navy">
                Upload Banner Image (JPG, PNG, WebP up to 10MB)
              </label>
              <label
                className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 cursor-pointer transition-colors ${
                  fileError
                    ? 'border-rose-400 bg-rose-50'
                    : 'border-slate-300 bg-softgrey hover:border-teal-accessible'
                }`}
              >
                <Upload className="w-5 h-5 text-teal-accessible mb-1.5" />
                <span className="text-xs font-medium text-navy text-center">
                  {imageFile ? imageFile.name : 'Choose image file (max 10MB)'}
                </span>
                <input
                  id="banner-image-file"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={(e) => handleFileChange(e.currentTarget)}
                />
              </label>
              {fileError && (
                <p role="alert" className="text-xs font-medium text-rose-700">
                  {fileError}
                </p>
              )}

              <div className="rounded-xl border border-slate-200 bg-softgrey overflow-hidden aspect-[16/10] flex items-center justify-center">
                {previewUrl ? (
                  <img
                    src={resolveAssetUrl(previewUrl)}
                    alt={form.alt_text || 'Banner preview'}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xs text-slate-400">Live image preview</span>
                )}
              </div>
            </div>
          </form>
        </section>

        {/* Banners Table */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-subtle overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-heading text-base font-bold text-navy">Configured Site Banners</h2>
            <span className="text-xs text-charcoal/70">{banners.length} total</span>
          </div>

          {loading ? (
            <p className="p-6 text-sm text-charcoal/75">Loading banners...</p>
          ) : banners.length === 0 ? (
            <p className="p-6 text-sm text-charcoal/75">No banners found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-softgrey text-navy text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3">Page / Section</th>
                    <th className="px-5 py-3">Headline</th>
                    <th className="px-5 py-3">Preview</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {banners.map((b) => (
                    <tr key={b.id} className="hover:bg-softgrey/50">
                      <td className="px-5 py-3.5">
                        <span className="font-semibold text-navy">{b.page_key}</span>
                        <span className="block text-xs text-charcoal/70">{b.section_key}</span>
                      </td>
                      <td className="px-5 py-3.5 max-w-md">
                        <p className="font-semibold text-navy truncate">{b.title}</p>
                        {b.cta_label && (
                          <p className="text-xs text-teal-accessible mt-0.5">
                            CTA: {b.cta_label} ({b.cta_link})
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        {b.image_url ? (
                          <img
                            src={resolveAssetUrl(b.image_url)}
                            alt={b.alt_text || b.title}
                            className="w-20 h-12 rounded object-cover border border-slate-200"
                          />
                        ) : (
                          <span className="text-xs text-slate-400">None</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            b.is_active === 1
                              ? 'bg-teal-soft text-teal-accessible'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {b.is_active === 1 ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleEdit(b)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-navy hover:bg-softgrey"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(b.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-200 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </AdminLayout>
  );
}
