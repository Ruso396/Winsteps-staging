import { FormEvent, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Upload, Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { SeoHead } from '../../components/common/SeoHead';
import { adminApi, resolveAssetUrl } from '../../services/api';
import { validateUploadFile } from '../../utils/fileValidation';
import { PostCategory, PostMediaItem } from '../../types';

const CATEGORIES: { value: PostCategory; label: string }[] = [
  { value: 'case_study', label: 'Case Study' },
  { value: 'poster', label: 'Poster / Highlight' },
  { value: 'evidence_card', label: 'Evidence Metric Card' },
  { value: 'school_card', label: 'School Education Card' },
  { value: 'higher_ed_card', label: 'Higher Education Card' },
  { value: 'leadership', label: 'Leadership Profile' },
];

interface PostFormState {
  id: number | null;
  category: PostCategory;
  title: string;
  summary: string;
  image_url: string;
  alt_text: string;
  metric_label: string;
  attribution: string;
  display_order: number;
  is_published: boolean;
}

const EMPTY_POST: PostFormState = {
  id: null,
  category: 'case_study',
  title: '',
  summary: '',
  image_url: '',
  alt_text: '',
  metric_label: '',
  attribution: '',
  display_order: 1,
  is_published: false,
};

export function AdminPostsPage() {
  const [posts, setPosts] = useState<PostMediaItem[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [form, setForm] = useState<PostFormState>(EMPTY_POST);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>('');
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadPosts = async (cat = categoryFilter) => {
    setLoading(true);
    try {
      const res = await adminApi.getPosts(cat);
      setPosts(res.posts);
    } catch (err) {
      setFeedback({ type: 'error', text: (err as Error).message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts(categoryFilter);
  }, [categoryFilter]);

  const handleEdit = (item: PostMediaItem) => {
    setForm({
      id: item.id,
      category: item.category,
      title: item.title,
      summary: item.summary,
      image_url: item.image_url || '',
      alt_text: item.alt_text || '',
      metric_label: item.metric_label || '',
      attribution: item.attribution || '',
      display_order: item.display_order,
      is_published: item.is_published === 1,
    });
    setImageFile(null);
    setFileError('');
    setPreviewUrl(resolveAssetUrl(item.image_url));
    setFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setForm(EMPTY_POST);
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
      fd.append('category', form.category);
      fd.append('title', form.title.trim());
      fd.append('summary', form.summary.trim());
      fd.append('image_url', form.image_url.trim());
      fd.append('alt_text', form.alt_text.trim());
      fd.append('metric_label', form.metric_label.trim());
      fd.append('attribution', form.attribution.trim());
      fd.append('display_order', String(form.display_order));
      fd.append('is_published', form.is_published ? '1' : '0');
      if (imageFile) {
        fd.append('image', imageFile);
      }

      if (form.id) {
        await adminApi.updatePost(form.id, fd);
        setFeedback({ type: 'success', text: 'Item updated successfully.' });
      } else {
        await adminApi.createPost(fd);
        setFeedback({ type: 'success', text: 'Item created successfully.' });
      }

      resetForm();
      await loadPosts(categoryFilter);
    } catch (err) {
      setFeedback({ type: 'error', text: (err as Error).message });
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (item: PostMediaItem) => {
    try {
      const fd = new FormData();
      fd.append('is_published', item.is_published === 1 ? '0' : '1');
      await adminApi.updatePost(item.id, fd);
      await loadPosts(categoryFilter);
    } catch (err) {
      setFeedback({ type: 'error', text: (err as Error).message });
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this item permanently?')) return;
    try {
      await adminApi.deletePost(id);
      if (form.id === id) resetForm();
      setFeedback({ type: 'success', text: 'Item deleted.' });
      await loadPosts(categoryFilter);
    } catch (err) {
      setFeedback({ type: 'error', text: (err as Error).message });
    }
  };

  return (
    <AdminLayout
      title="Posts, Case Studies, Evidence & Leadership"
      subtitle="Draft, approve and publish case studies, evidence cards (only after verification), school/higher-ed visuals and leadership profiles."
    >
      <SeoHead
        title="Posts & Media | WINSTEPS CMS"
        description="Manage WINSTEPS posts, case studies, evidence metrics and leadership profiles."
        canonicalPath="/admin/posts"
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

        {/* Create / Edit Form */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-heading text-lg font-bold text-navy">
              {form.id ? `Edit Item #${form.id}` : 'Add New Content / Media Card'}
            </h2>
            {form.id && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-teal-accessible hover:underline"
              >
                Cancel edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="post-category" className="block text-xs font-semibold text-navy mb-1">
                    Category *
                  </label>
                  <select
                    id="post-category"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as PostCategory })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="post-metric" className="block text-xs font-semibold text-navy mb-1">
                    Metric / Badge Label
                  </label>
                  <input
                    id="post-metric"
                    type="text"
                    value={form.metric_label}
                    onChange={(e) => setForm({ ...form, metric_label: e.target.value })}
                    placeholder="e.g., 55 Colleges or Role"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="post-order" className="block text-xs font-semibold text-navy mb-1">
                    Display Order
                  </label>
                  <input
                    id="post-order"
                    type="number"
                    value={form.display_order}
                    onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="post-title" className="block text-xs font-semibold text-navy mb-1">
                  Title *
                </label>
                <input
                  id="post-title"
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label htmlFor="post-summary" className="block text-xs font-semibold text-navy mb-1">
                  Summary / Copy *
                </label>
                <textarea
                  id="post-summary"
                  rows={3}
                  required
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="post-attribution" className="block text-xs font-semibold text-navy mb-1">
                    Attribution / Provenance Note
                  </label>
                  <input
                    id="post-attribution"
                    type="text"
                    value={form.attribution}
                    onChange={(e) => setForm({ ...form, attribution: e.target.value })}
                    placeholder="e.g., Founding-team delivery experience"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="post-alt" className="block text-xs font-semibold text-navy mb-1">
                    Image Alt Text
                  </label>
                  <input
                    id="post-alt"
                    type="text"
                    value={form.alt_text}
                    onChange={(e) => setForm({ ...form, alt_text: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="post-image-url" className="block text-xs font-semibold text-navy mb-1">
                  Image URL (or upload file on right)
                </label>
                <input
                  id="post-image-url"
                  type="text"
                  value={form.image_url}
                  onChange={(e) => {
                    setForm({ ...form, image_url: e.target.value });
                    if (!imageFile) setPreviewUrl(e.target.value);
                  }}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm font-medium text-navy cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                  className="h-4 w-4 rounded border-slate-300 text-teal-accessible"
                />
                <span>Approved &amp; Published on public site</span>
              </label>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-teal-accessible disabled:opacity-60 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>{saving ? 'Saving...' : form.id ? 'Save Item Changes' : 'Create Item'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <label htmlFor="post-image-file" className="block text-xs font-semibold text-navy">
                Upload Media Image (JPG, PNG, WebP up to 10MB)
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
                  id="post-image-file"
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
                    alt={form.alt_text || 'Preview'}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xs text-slate-400">Live media preview</span>
                )}
              </div>
            </div>
          </form>
        </section>

        {/* Filter & Table */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-subtle overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-heading text-base font-bold text-navy">Content &amp; Media Items</h2>
            <div className="flex items-center gap-2">
              <label htmlFor="filter-category" className="text-xs font-semibold text-navy">
                Category:
              </label>
              <select
                id="filter-category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs bg-white"
              >
                <option value="all">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <p className="p-6 text-sm text-charcoal/75">Loading content items...</p>
          ) : posts.length === 0 ? (
            <p className="p-6 text-sm text-charcoal/75">No items in this category.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-softgrey text-navy text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3">Order</th>
                    <th className="px-5 py-3">Category</th>
                    <th className="px-5 py-3">Title &amp; Attribution</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {posts.map((p) => (
                    <tr key={p.id} className="hover:bg-softgrey/50">
                      <td className="px-5 py-3.5 font-mono text-xs text-charcoal/80">{p.display_order}</td>
                      <td className="px-5 py-3.5">
                        <span className="inline-block px-2 py-0.5 rounded bg-softgrey text-navy text-xs font-semibold">
                          {p.category}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 max-w-md">
                        <p className="font-semibold text-navy">{p.title}</p>
                        {p.metric_label && (
                          <p className="text-xs text-teal-accessible">{p.metric_label}</p>
                        )}
                        {p.attribution && (
                          <p className="text-[11px] text-charcoal/70 mt-0.5">{p.attribution}</p>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        <button
                          type="button"
                          onClick={() => handleTogglePublish(p)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                            p.is_published === 1
                              ? 'bg-teal-soft text-teal-accessible'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}
                        >
                          {p.is_published === 1 ? (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span>Published</span>
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span>Draft / Unapproved</span>
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-5 py-3.5 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleEdit(p)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-navy hover:bg-softgrey"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p.id)}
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
