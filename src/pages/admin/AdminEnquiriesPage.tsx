import { useEffect, useState } from 'react';
import { Search, CheckCircle2, AlertCircle } from 'lucide-react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { SeoHead } from '../../components/common/SeoHead';
import { adminApi } from '../../services/api';
import { EnquiryRecord, EnquiryStatus, EnquiryStatusOption } from '../../types';

const PIPELINE_STAGES: EnquiryStatusOption[] = [
  { value: 'new', label: 'New Enquiry' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'discovery', label: 'Discovery' },
  { value: 'proposal', label: 'Proposal' },
  { value: 'negotiation', label: 'Negotiation' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'closed', label: 'Closed' },
];

function firstNonEmpty(...values: Array<string | null | undefined>): string | null {
  for (const val of values) {
    if (val === null || val === undefined) continue;
    const trimmed = String(val).trim();
    if (trimmed !== '') return trimmed;
  }
  return null;
}

function normaliseEnquiry(raw: EnquiryRecord): EnquiryRecord {
  const institution_type =
    firstNonEmpty(raw.institution_type, raw.institutionType, raw.enquiry_type) || 'Other';
  const rawInstitutionName = firstNonEmpty(
    raw.institution_name,
    raw.institutionName,
    raw.school_name
  );
  const institution_name =
    rawInstitutionName ||
    (institution_type === 'Parent'
      ? 'Parent / Family Enquiry'
      : institution_type === 'Student / Individual Learner'
        ? 'Individual Learner'
        : institution_type);

  const full_name = firstNonEmpty(raw.full_name, raw.fullName, raw.name) || 'Not provided';
  const designation = firstNonEmpty(raw.designation, raw.coordinator_name);
  const official_email = firstNonEmpty(raw.official_email, raw.officialEmail, raw.email);
  const primary_requirement =
    firstNonEmpty(
      raw.primary_requirement,
      raw.primaryRequirement,
      raw.interested_programme
    ) || 'Not specified';
  const contact_number = firstNonEmpty(raw.contact_number, raw.contactNumber, raw.phone);
  const city_state = firstNonEmpty(raw.city_state, raw.cityState, raw.city);
  const preferred_term = firstNonEmpty(
    raw.preferred_term,
    raw.preferredTerm,
    raw.preferred_mode
  );
  const additional_info = firstNonEmpty(raw.additional_info, raw.additionalInfo, raw.message);
  const consent_timestamp = firstNonEmpty(raw.consent_timestamp, raw.consentTimestamp);
  const created_at = firstNonEmpty(raw.created_at, raw.createdAt);
  const source_utm = firstNonEmpty(raw.source_utm, raw.sourceUtm);
  const rawStatus = firstNonEmpty(raw.status) || 'new';
  const status = rawStatus.toLowerCase() as EnquiryStatus;

  const rawConsentAccepted =
    raw.consent_accepted !== undefined ? raw.consent_accepted : raw.consentAccepted;
  const consent_accepted =
    rawConsentAccepted === undefined || rawConsentAccepted === null
      ? null
      : rawConsentAccepted === true || rawConsentAccepted === 1
        ? 1
        : 0;

  return {
    ...raw,
    full_name,
    designation,
    institution_name,
    institution_type,
    official_email,
    primary_requirement,
    contact_number,
    city_state,
    preferred_term,
    additional_info,
    consent_accepted,
    consent_timestamp,
    source_utm,
    status,
    created_at,
  };
}

function formatTimestamp(value?: string | null, fallback = 'Not recorded'): string {
  if (value === null || value === undefined) return fallback;
  const trimmed = String(value).trim();
  if (!trimmed) return fallback;
  const isoCandidate = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(trimmed)
    ? `${trimmed.replace(' ', 'T')}Z`
    : trimmed;
  const date = new Date(isoCandidate);
  if (Number.isNaN(date.getTime())) return fallback;
  return date.toLocaleString();
}

export function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [stageOptions, setStageOptions] = useState<EnquiryStatusOption[]>(PIPELINE_STAGES);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadEnquiries = async (status = statusFilter, search = searchQuery) => {
    setLoading(true);
    try {
      const res = await adminApi.getEnquiries(status, search);
      setEnquiries((res.enquiries || []).map(normaliseEnquiry));
      if (Array.isArray(res.status_options) && res.status_options.length > 0) {
        setStageOptions(res.status_options);
      }
    } catch (err) {
      setFeedback({ type: 'error', text: (err as Error).message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries(statusFilter, searchQuery);
  }, [statusFilter]);

  const handleStatusChange = async (id: number, newStatus: EnquiryStatus) => {
    setFeedback(null);
    try {
      const res = await adminApi.updateEnquiryStatus(id, newStatus);
      const updated = normaliseEnquiry(res.enquiry);
      setEnquiries((prev) => prev.map((e) => (e.id === id ? updated : e)));
      const stageLabel = stageOptions.find((s) => s.value === updated.status)?.label || updated.status;
      setFeedback({ type: 'success', text: `Enquiry #${id} moved to "${stageLabel}".` });
    } catch (err) {
      setFeedback({ type: 'error', text: (err as Error).message });
    }
  };

  return (
    <AdminLayout
      title="Institutional Consultation Enquiries"
      subtitle={`Track leads through the WINSTEPS CRM pipeline: ${stageOptions.map((s) => s.label).join(' → ')}.`}
    >
      <SeoHead
        title="Enquiries Pipeline | WINSTEPS CMS"
        description="Manage institutional consultation enquiries."
        canonicalPath="/admin/enquiries"
        noIndex
      />

      <div className="space-y-6">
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

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-subtle">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              loadEnquiries(statusFilter, searchQuery);
            }}
            className="flex items-center gap-2 flex-1 min-w-[240px] max-w-md"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search institution, name or email..."
                aria-label="Search enquiries"
                className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-teal-accessible transition-colors"
            >
              Search
            </button>
          </form>

          <div className="flex items-center gap-2">
            <label htmlFor="pipeline-filter" className="text-xs font-semibold text-navy">
              Stage:
            </label>
            <select
              id="pipeline-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              <option value="all">All Stages</option>
              {stageOptions.map((stage) => (
                <option key={stage.value} value={stage.value}>
                  {stage.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Enquiries List */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-subtle overflow-hidden">
          {loading ? (
            <p className="p-6 text-sm text-charcoal/75">Loading institutional enquiries...</p>
          ) : enquiries.length === 0 ? (
            <p className="p-6 text-sm text-charcoal/75">
              No consultation enquiries match the current filter.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-softgrey text-navy text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3">Institution &amp; Decision-Maker</th>
                    <th className="px-5 py-3">Requirement &amp; Term</th>
                    <th className="px-5 py-3">Contact &amp; Consent</th>
                    <th className="px-5 py-3">Pipeline Stage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 align-top">
                  {enquiries.map((enq) => (
                    <tr key={enq.id} className="hover:bg-softgrey/40">
                      <td className="px-5 py-4 space-y-1">
                        <p className="font-bold text-navy">{enq.institution_name}</p>
                        <p className="text-xs font-medium text-teal-accessible">{enq.institution_type}</p>
                        <p className="text-xs text-charcoal">
                          {enq.full_name}
                          {enq.designation && enq.designation !== enq.full_name
                            ? ` — ${enq.designation}`
                            : ''}
                        </p>
                        {enq.city_state && <p className="text-xs text-charcoal/70">{enq.city_state}</p>}
                      </td>

                      <td className="px-5 py-4 space-y-1 max-w-sm">
                        <p className="font-semibold text-navy text-xs">{enq.primary_requirement}</p>
                        {enq.preferred_term ? (
                          <p className="text-xs text-charcoal/80">Term: {enq.preferred_term}</p>
                        ) : (
                          <p className="text-xs text-slate-500">Term: Not specified</p>
                        )}
                        {enq.additional_info && (
                          <p className="text-xs text-charcoal/80 leading-relaxed bg-softgrey p-2 rounded mt-1">
                            {enq.additional_info}
                          </p>
                        )}
                        {enq.source_utm && (
                          <p className="text-[11px] text-slate-500">Source: {enq.source_utm}</p>
                        )}
                      </td>

                      <td className="px-5 py-4 space-y-1 text-xs">
                        {enq.official_email ? (
                          <a
                            href={`mailto:${enq.official_email}`}
                            className="text-teal-accessible font-medium hover:underline block"
                          >
                            {enq.official_email}
                          </a>
                        ) : (
                          <p className="text-slate-500">Email not provided</p>
                        )}
                        {enq.contact_number ? (
                          <p className="text-charcoal">{enq.contact_number}</p>
                        ) : (
                          <p className="text-slate-500">Phone not provided</p>
                        )}
                        <p className="text-[11px] text-slate-500 pt-1">
                          Consent: {formatTimestamp(enq.consent_timestamp, 'Not recorded')}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Received: {formatTimestamp(enq.created_at, 'Not recorded')}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <label htmlFor={`status-${enq.id}`} className="sr-only">
                          Pipeline stage for {enq.institution_name}
                        </label>
                        <select
                          id={`status-${enq.id}`}
                          value={enq.status}
                          onChange={(e) => handleStatusChange(enq.id, e.target.value as EnquiryStatus)}
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy bg-white"
                        >
                          {stageOptions.map((stage) => (
                            <option key={stage.value} value={stage.value}>
                              {stage.label}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
