import { FormEvent, useEffect, useState } from 'react';
import { Save, Upload, CheckCircle2, AlertCircle, FileText } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { SeoHead } from '../../components/common/SeoHead';
import { adminApi, resolveAssetUrl } from '../../services/api';
import { validateUploadFile } from '../../utils/fileValidation';
import { SiteSettings } from '../../types';

export function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>({
    brochure_url: '',
    contact_email: 'connect@winsteps.academy',
    partnership_email: 'partnerships@winsteps.academy',
    linkedin_url: '',
    show_evidence_module: false,
    official_phone: '',
    official_address: '',
  });
  const [brochureFile, setBrochureFile] = useState<File | null>(null);
  const [brochureError, setBrochureError] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    adminApi
      .getSettings()
      .then((res) => {
        setSettings(res.settings);
      })
      .catch((err) => {
        setFeedback({ type: 'error', text: (err as Error).message });
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleBrochureChange = (input: HTMLInputElement) => {
    const file = input.files?.[0] || null;
    if (!file) {
      setBrochureFile(null);
      setBrochureError('');
      return;
    }

    const validationError = validateUploadFile(file, 'pdf');
    if (validationError) {
      setBrochureFile(null);
      setBrochureError(validationError);
      input.value = '';
      return;
    }

    setBrochureError('');
    setBrochureFile(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (brochureFile) {
      const validationError = validateUploadFile(brochureFile, 'pdf');
      if (validationError) {
        setBrochureError(validationError);
        setFeedback({ type: 'error', text: validationError });
        return;
      }
    }

    setSaving(true);

    try {
      const fd = new FormData();
      fd.append('brochure_url', settings.brochure_url || '');
      fd.append('contact_email', settings.contact_email || '');
      fd.append('partnership_email', settings.partnership_email || '');
      fd.append('linkedin_url', settings.linkedin_url || '');
      fd.append('official_phone', settings.official_phone || '');
      fd.append('official_address', settings.official_address || '');
      fd.append('show_evidence_module', settings.show_evidence_module ? 'true' : 'false');
      if (brochureFile) {
        fd.append('brochure_file', brochureFile);
      }

      const res = await adminApi.updateSettings(fd);
      setSettings(res.settings);
      setBrochureFile(null);
      setFeedback({ type: 'success', text: 'Site settings saved successfully.' });
    } catch (err) {
      setFeedback({ type: 'error', text: (err as Error).message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      title="Site Settings & Governance Controls"
      subtitle="Manage official contact details, Institutional Partnership Brochure PDF, LinkedIn URL and Evidence Metrics visibility."
    >
      <SeoHead
        title="Site Settings | WINSTEPS CMS"
        description="Configure WINSTEPS public settings and brochure."
        canonicalPath="/admin/settings"
        noIndex
      />

      <div className="max-w-3xl space-y-6">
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

        {loading ? (
          <p className="text-sm text-charcoal/75">Loading settings...</p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-subtle space-y-6"
          >
            {/* Evidence Module Visibility Governance Toggle */}
            <div className="rounded-xl bg-softgrey border border-slate-200 p-5 space-y-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-heading text-base font-bold text-navy">
                    Evidence Metrics Module Visibility
                  </h2>
                  <p className="text-xs text-charcoal/80 mt-1 leading-relaxed">
                    Keep disabled until all historical figures (55 colleges, 2,923 polytechnic learners, 32
                    faculty, 4 districts) are verified against source records with entity attribution and
                    permissions.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 cursor-pointer shrink-0 pt-1">
                  <input
                    type="checkbox"
                    checked={settings.show_evidence_module}
                    onChange={(e) =>
                      setSettings({ ...settings, show_evidence_module: e.target.checked })
                    }
                    className="h-5 w-5 rounded border-slate-300 text-teal-accessible"
                  />
                  <span className="text-xs font-bold text-navy">
                    {settings.show_evidence_module ? 'Visible' : 'Hidden'}
                  </span>
                </label>
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="setting-contact-email" className="block text-xs font-semibold text-navy mb-1">
                  General Contact Email
                </label>
                <input
                  id="setting-contact-email"
                  type="email"
                  value={settings.contact_email}
                  onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="setting-partnership-email"
                  className="block text-xs font-semibold text-navy mb-1"
                >
                  Institutional Partnerships Email
                </label>
                <input
                  id="setting-partnership-email"
                  type="email"
                  value={settings.partnership_email}
                  onChange={(e) => setSettings({ ...settings, partnership_email: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="setting-linkedin" className="block text-xs font-semibold text-navy mb-1">
                  Official LinkedIn URL
                </label>
                <input
                  id="setting-linkedin"
                  type="url"
                  value={settings.linkedin_url}
                  onChange={(e) => setSettings({ ...settings, linkedin_url: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="setting-phone" className="block text-xs font-semibold text-navy mb-1">
                  Official Phone (Optional)
                </label>
                <input
                  id="setting-phone"
                  type="text"
                  value={settings.official_phone || ''}
                  onChange={(e) => setSettings({ ...settings, official_phone: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="setting-address" className="block text-xs font-semibold text-navy mb-1">
                Registered / Office Address (Optional)
              </label>
              <input
                id="setting-address"
                type="text"
                value={settings.official_address || ''}
                onChange={(e) => setSettings({ ...settings, official_address: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>

            {/* Brochure PDF Upload / URL */}
            <div className="space-y-3 pt-2 border-t border-slate-200">
              <h3 className="font-heading text-sm font-bold text-navy">
                Institutional Partnership Brochure (PDF)
              </h3>
              <p className="text-xs text-charcoal/75">
                Leave empty to hide the download button on the Contact page until the 6-8 page brochure is
                approved.
              </p>

              <div>
                <label htmlFor="setting-brochure-url" className="block text-xs font-semibold text-navy mb-1">
                  Brochure URL
                </label>
                <input
                  id="setting-brochure-url"
                  type="text"
                  value={settings.brochure_url}
                  onChange={(e) => setSettings({ ...settings, brochure_url: e.target.value })}
                  placeholder="/uploads/winsteps-brochure.pdf or external URL"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <label
                className={`flex items-center gap-3 rounded-xl border border-dashed px-4 py-3 cursor-pointer ${
                  brochureError
                    ? 'border-rose-400 bg-rose-50'
                    : 'border-slate-300 bg-softgrey hover:border-teal-accessible'
                }`}
              >
                <Upload className="w-4 h-4 text-teal-accessible shrink-0" />
                <span className="text-xs font-medium text-navy">
                  {brochureFile ? `Selected PDF: ${brochureFile.name}` : 'Upload Brochure PDF (max 10MB)'}
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  className="sr-only"
                  onChange={(e) => handleBrochureChange(e.currentTarget)}
                />
              </label>
              {brochureError && (
                <p role="alert" className="text-xs font-medium text-rose-700">
                  {brochureError}
                </p>
              )}

              {settings.brochure_url && (
                <a
                  href={resolveAssetUrl(settings.brochure_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-accessible hover:underline"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Preview current brochure link</span>
                </a>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-teal-accessible disabled:opacity-60 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'Saving Settings...' : 'Save Settings'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </AdminLayout>
  );
}
