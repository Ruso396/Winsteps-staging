import { FormEvent, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { PublicLayout } from '../components/layout/PublicLayout';
import { SeoHead } from '../components/common/SeoHead';
import { VerifiedSeal } from '../components/common/VerifiedSeal';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { FALLBACK_MEDIA } from '../config/fallbackMedia';
import { publicApi, resolveAssetUrl } from '../services/api';
import { SiteSettings } from '../types';

const INSTITUTION_TYPES = [
  'School',
  'College',
  'University',
  'Polytechnic',
  'Vocational Institution',
  'Educational Group',
  'Other',
];

const REQUIREMENT_OPTIONS = [
  'Learning & Future Skills',
  'Career & Industry Connect',
  'Digital Learning & Intelligence',
  'Institutional Growth & Innovation',
  'Annual Partnership / Centre of Excellence',
  'Other',
];

const REQUIREMENT_QUERY_MAP: Record<string, string> = {
  learning: 'Learning & Future Skills',
  career: 'Career & Industry Connect',
  digital: 'Digital Learning & Intelligence',
  growth: 'Institutional Growth & Innovation',
  annual: 'Annual Partnership / Centre of Excellence',
  other: 'Other',
};

function resolveRequirementParam(param: string | null): string {
  if (!param) return '';
  const lower = param.trim().toLowerCase();
  if (REQUIREMENT_QUERY_MAP[lower]) {
    return REQUIREMENT_QUERY_MAP[lower];
  }
  const exact = REQUIREMENT_OPTIONS.find((opt) => opt.toLowerCase() === lower);
  return exact || '';
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [settings, setSettings] = useState<SiteSettings>({
    brochure_url: '',
    contact_email: 'connect@winsteps.academy',
    partnership_email: 'partnerships@winsteps.academy',
    linkedin_url: '',
    show_evidence_module: false,
  });

  const [formState, setFormState] = useState({
    full_name: '',
    designation: '',
    institution_name: '',
    institution_type: '',
    official_email: '',
    primary_requirement: resolveRequirementParam(searchParams.get('requirement')),
    contact_number: '',
    city_state: '',
    preferred_term: '',
    additional_info: '',
    consent_accepted: false,
    website: '', // honeypot
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmationMessage, setConfirmationMessage] = useState('');

  useEffect(() => {
    const reqParam = resolveRequirementParam(searchParams.get('requirement'));
    if (reqParam) {
      setFormState((prev) => ({ ...prev, primary_requirement: reqParam }));
    }
  }, [searchParams]);

  useEffect(() => {
    let mounted = true;
    publicApi
      .getPublicSettings()
      .then((res) => {
        if (mounted && res.settings) {
          setSettings(res.settings);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const utmSummary = (() => {
    const utmParts = ['utm_source', 'utm_medium', 'utm_campaign']
      .map((k) => {
        const val = searchParams.get(k);
        return val ? `${k}=${val}` : null;
      })
      .filter(Boolean);
    return utmParts.join('&');
  })();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setSubmitError('');

    const clientErrors: Record<string, string> = {};
    if (!formState.full_name.trim()) clientErrors.full_name = 'Please enter your full name.';
    if (!formState.designation.trim()) clientErrors.designation = 'Please enter your designation.';
    if (!formState.institution_name.trim())
      clientErrors.institution_name = 'Please enter your institution name.';
    if (!formState.institution_type) clientErrors.institution_type = 'Please select an institution type.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.official_email.trim())) {
      clientErrors.official_email = 'Please enter a valid official email address.';
    }
    if (!formState.primary_requirement) {
      clientErrors.primary_requirement = 'Please select your primary institutional requirement.';
    }
    if (!formState.consent_accepted) {
      clientErrors.consent_accepted =
        'Please agree to be contacted regarding this enquiry and acknowledge the Privacy Policy.';
    }

    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await publicApi.submitEnquiry({
        ...formState,
        source_utm: utmSummary || undefined,
      });
      setConfirmationMessage(response.message);
      setFormState({
        full_name: '',
        designation: '',
        institution_name: '',
        institution_type: '',
        official_email: '',
        primary_requirement: '',
        contact_number: '',
        city_state: '',
        preferred_term: '',
        additional_info: '',
        consent_accepted: false,
        website: '',
      });
    } catch (err) {
      const error = err as Error & { fields?: Record<string, string> };
      if (error.fields) {
        setFieldErrors(error.fields);
      }
      setSubmitError(error.message || 'Unable to submit your consultation enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PublicLayout settingsOverride={settings}>
      <SeoHead
        title="Institutional Partnerships & Consultation | WINSTEPS"
        description="Request an institutional discovery session or consultation with WINSTEPS for school and higher education capability partnerships."
        canonicalPath="/contact"
      />

      {/* Hero */}
      <section className="bg-navy bg-institutional-grid text-white py-16 sm:py-20 border-b border-navy-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15">
                <VerifiedSeal variant="onDark" size="sm" />
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-slate-100">
                  Connect With WINSTEPS
                </p>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white leading-[1.1] tracking-[-0.025em]">
                Meaningful Partnerships Begin with a Conversation.
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-[1.65] max-w-2xl">
                Explore new possibilities for learner development, institutional advancement and educational
                innovation through a customised WINSTEPS partnership.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-navy-dark shadow-elevated">
                <div className="aspect-[16/10] overflow-hidden bg-navy-light/30">
                  <ImageWithFallback
                    src={null}
                    fallbackSrc={FALLBACK_MEDIA.contactHero.url}
                    alt={FALLBACK_MEDIA.contactHero.alt}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Consultation Layout */}
      <section className="py-16 sm:py-22 bg-softgrey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Discovery Session Expectations + Contacts + Brochure */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-8 shadow-subtle space-y-5">
                <h2 className="font-heading text-2xl font-bold text-navy leading-snug">
                  Request an Institutional Discovery Session.
                </h2>
                <p className="text-sm sm:text-base text-charcoal/85 leading-[1.65]">
                  An initial conversation helps clarify academic priorities, learner development needs,
                  educator requirements, technology readiness and long-term institutional objectives.
                </p>
                <div className="pt-3 border-t border-slate-100">
                  <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-teal-accessible mb-4">
                    What to Expect
                  </h3>
                  <ul className="space-y-3.5 text-sm text-charcoal/90">
                    <li className="flex items-start gap-3">
                      <VerifiedSeal variant="teal" size="sm" className="mt-0.5" />
                      <span>A focused discussion around your institutional priorities</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <VerifiedSeal variant="teal" size="sm" className="mt-0.5" />
                      <span>Identification of relevant development opportunities</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <VerifiedSeal variant="teal" size="sm" className="mt-0.5" />
                      <span>Exploration of suitable partnership models</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <VerifiedSeal variant="teal" size="sm" className="mt-0.5" />
                      <span>Agreed practical next steps for your academic calendar</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-8 shadow-subtle space-y-4">
                <h2 className="font-heading text-xl font-bold text-navy">Connect With WINSTEPS</h2>
                <div className="space-y-3.5 text-sm text-charcoal/90">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-teal-accessible shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy">General Enquiries</p>
                      <a
                        href={`mailto:${settings.contact_email || 'connect@winsteps.academy'}`}
                        className="text-teal-accessible hover:underline break-all"
                      >
                        {settings.contact_email || 'connect@winsteps.academy'}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-teal-accessible shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy">Institutional Partnerships</p>
                      <a
                        href={`mailto:${settings.partnership_email || 'partnerships@winsteps.academy'}`}
                        className="text-teal-accessible hover:underline break-all"
                      >
                        {settings.partnership_email || 'partnerships@winsteps.academy'}
                      </a>
                    </div>
                  </div>
                  {settings.official_phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-teal-accessible shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-navy">Telephone</p>
                        <span>{settings.official_phone}</span>
                      </div>
                    </div>
                  )}
                  {settings.official_address && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-teal-accessible shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-navy">Office Address</p>
                        <span>{settings.official_address}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-charcoal/75">
                  <Clock className="w-4 h-4 text-teal-accessible shrink-0" aria-hidden="true" />
                  <span>Target institutional response window: one business day.</span>
                </div>
              </div>

              {/* Ungated Brochure Download — hidden if URL is empty/unpublished */}
              {settings.brochure_url && (
                <div className="rounded-2xl bg-navy bg-institutional-grid text-white p-7 sm:p-8 shadow-card space-y-4">
                  <h2 className="font-heading text-xl font-bold text-white">
                    Institutional Partnership Brochure
                  </h2>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    Download the WINSTEPS institutional overview for leadership teams, trustees and academic
                    committees.
                  </p>
                  <a
                    href={resolveAssetUrl(settings.brochure_url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-lg bg-teal-accessible text-white font-semibold text-sm hover:bg-teal transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download Institutional Partnership Brochure</span>
                  </a>
                </div>
              )}
            </aside>

            {/* Right Column: Consultation Form */}
            <div id="consultation-form" className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-9 shadow-card">
                <div className="pb-5 border-b border-slate-100">
                  <h2 className="font-heading text-2xl font-bold text-navy">
                    Begin Your Institutional Journey.
                  </h2>
                  <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                    Fields marked with an asterisk (*) are required. No student records or sensitive
                    attachments should be submitted through this enquiry form.
                  </p>
                </div>

                {confirmationMessage ? (
                  <div
                    role="status"
                    className="mt-6 rounded-2xl bg-teal-tint border border-teal-accessible/30 p-7 space-y-4"
                  >
                    <div className="flex items-center gap-3 text-navy font-heading font-bold text-lg">
                      <VerifiedSeal variant="teal" size="lg" />
                      <span>Institutional Enquiry Received</span>
                    </div>
                    <p className="text-sm sm:text-base text-charcoal leading-relaxed">
                      {confirmationMessage}
                    </p>
                    <button
                      type="button"
                      onClick={() => setConfirmationMessage('')}
                      className="text-xs font-semibold text-teal-accessible hover:underline"
                    >
                      Submit another institutional enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    {submitError && (
                      <div
                        role="alert"
                        className="rounded-xl bg-rose-50 border border-rose-200 p-4 flex items-start gap-3 text-sm text-rose-900"
                      >
                        <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    {/* Honeypot field for bot protection */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formState.website}
                        onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="full_name" className="block text-sm font-semibold text-navy mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="full_name"
                          name="full_name"
                          type="text"
                          required
                          value={formState.full_name}
                          onChange={(e) => setFormState({ ...formState, full_name: e.target.value })}
                          aria-invalid={Boolean(fieldErrors.full_name)}
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal focus:border-teal-accessible"
                        />
                        {fieldErrors.full_name && (
                          <p className="mt-1 text-xs text-rose-700">{fieldErrors.full_name}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="designation" className="block text-sm font-semibold text-navy mb-1.5">
                          Designation *
                        </label>
                        <input
                          id="designation"
                          name="designation"
                          type="text"
                          required
                          placeholder="e.g., Principal, Trustee, Academic Director"
                          value={formState.designation}
                          onChange={(e) => setFormState({ ...formState, designation: e.target.value })}
                          aria-invalid={Boolean(fieldErrors.designation)}
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal focus:border-teal-accessible"
                        />
                        {fieldErrors.designation && (
                          <p className="mt-1 text-xs text-rose-700">{fieldErrors.designation}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="institution_name"
                          className="block text-sm font-semibold text-navy mb-1.5"
                        >
                          Institution Name *
                        </label>
                        <input
                          id="institution_name"
                          name="institution_name"
                          type="text"
                          required
                          value={formState.institution_name}
                          onChange={(e) => setFormState({ ...formState, institution_name: e.target.value })}
                          aria-invalid={Boolean(fieldErrors.institution_name)}
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal focus:border-teal-accessible"
                        />
                        {fieldErrors.institution_name && (
                          <p className="mt-1 text-xs text-rose-700">{fieldErrors.institution_name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="institution_type"
                          className="block text-sm font-semibold text-navy mb-1.5"
                        >
                          Institution Type *
                        </label>
                        <select
                          id="institution_type"
                          name="institution_type"
                          required
                          value={formState.institution_type}
                          onChange={(e) => setFormState({ ...formState, institution_type: e.target.value })}
                          aria-invalid={Boolean(fieldErrors.institution_type)}
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal bg-white focus:border-teal-accessible"
                        >
                          <option value="">Select institution type</option>
                          {INSTITUTION_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.institution_type && (
                          <p className="mt-1 text-xs text-rose-700">{fieldErrors.institution_type}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="official_email"
                          className="block text-sm font-semibold text-navy mb-1.5"
                        >
                          Official Email Address *
                        </label>
                        <input
                          id="official_email"
                          name="official_email"
                          type="email"
                          required
                          value={formState.official_email}
                          onChange={(e) => setFormState({ ...formState, official_email: e.target.value })}
                          aria-invalid={Boolean(fieldErrors.official_email)}
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal focus:border-teal-accessible"
                        />
                        {fieldErrors.official_email && (
                          <p className="mt-1 text-xs text-rose-700">{fieldErrors.official_email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="primary_requirement"
                          className="block text-sm font-semibold text-navy mb-1.5"
                        >
                          Primary Institutional Requirement *
                        </label>
                        <select
                          id="primary_requirement"
                          name="primary_requirement"
                          required
                          value={formState.primary_requirement}
                          onChange={(e) =>
                            setFormState({ ...formState, primary_requirement: e.target.value })
                          }
                          aria-invalid={Boolean(fieldErrors.primary_requirement)}
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal bg-white focus:border-teal-accessible"
                        >
                          <option value="">Select primary requirement</option>
                          {REQUIREMENT_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.primary_requirement && (
                          <p className="mt-1 text-xs text-rose-700">{fieldErrors.primary_requirement}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div>
                        <label
                          htmlFor="contact_number"
                          className="block text-sm font-semibold text-navy mb-1.5"
                        >
                          Contact Number
                        </label>
                        <input
                          id="contact_number"
                          name="contact_number"
                          type="tel"
                          value={formState.contact_number}
                          onChange={(e) => setFormState({ ...formState, contact_number: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal focus:border-teal-accessible"
                        />
                      </div>

                      <div>
                        <label htmlFor="city_state" className="block text-sm font-semibold text-navy mb-1.5">
                          City / State
                        </label>
                        <input
                          id="city_state"
                          name="city_state"
                          type="text"
                          value={formState.city_state}
                          onChange={(e) => setFormState({ ...formState, city_state: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal focus:border-teal-accessible"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="preferred_term"
                          className="block text-sm font-semibold text-navy mb-1.5"
                        >
                          Preferred Academic Term
                        </label>
                        <input
                          id="preferred_term"
                          name="preferred_term"
                          type="text"
                          placeholder="e.g., Academic Year 2027-28"
                          value={formState.preferred_term}
                          onChange={(e) => setFormState({ ...formState, preferred_term: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal focus:border-teal-accessible"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="additional_info"
                        className="block text-sm font-semibold text-navy mb-1.5"
                      >
                        Additional Information
                      </label>
                      <textarea
                        id="additional_info"
                        name="additional_info"
                        rows={4}
                        placeholder="Share institutional priorities, learner cohort stages or preferred discovery session timings."
                        value={formState.additional_info}
                        onChange={(e) => setFormState({ ...formState, additional_info: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal focus:border-teal-accessible"
                      />
                    </div>

                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          id="consent_accepted"
                          name="consent_accepted"
                          type="checkbox"
                          checked={formState.consent_accepted}
                          onChange={(e) =>
                            setFormState({ ...formState, consent_accepted: e.target.checked })
                          }
                          aria-invalid={Boolean(fieldErrors.consent_accepted)}
                          className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-accessible focus:ring-teal-accessible"
                        />
                        <span className="text-sm text-charcoal/90 leading-relaxed">
                          I agree to be contacted regarding this enquiry and acknowledge the{' '}
                          <Link
                            to="/privacy-policy"
                            className="text-teal-accessible font-semibold underline underline-offset-2"
                          >
                            Privacy Policy
                          </Link>
                          . *
                        </span>
                      </label>
                      {fieldErrors.consent_accepted && (
                        <p className="mt-1 text-xs text-rose-700">{fieldErrors.consent_accepted}</p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-lg bg-navy text-white font-semibold text-sm sm:text-base hover:bg-teal-accessible disabled:opacity-60 transition-colors shadow-subtle"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {submitting
                            ? 'Submitting Consultation Request...'
                            : 'Request an Institutional Consultation'}
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
