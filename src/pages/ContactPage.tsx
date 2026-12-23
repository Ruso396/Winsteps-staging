import { FormEvent, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Download,
  Loader2,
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
import { ContactRopeHero } from '../components/contact/ContactRopeHero';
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

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateField = (
    name: keyof typeof formState,
    state: typeof formState = formState
  ): string => {
    switch (name) {
      case 'full_name':
        return state.full_name.trim() ? '' : 'Please enter your full name.';
      case 'designation':
        return state.designation.trim() ? '' : 'Please enter your designation.';
      case 'institution_name':
        return state.institution_name.trim() ? '' : 'Please enter your institution name.';
      case 'institution_type':
        return state.institution_type ? '' : 'Please select an institution type.';
      case 'official_email':
        if (!state.official_email.trim()) return 'Please enter your official email address.';
        return EMAIL_REGEX.test(state.official_email.trim())
          ? ''
          : 'Please enter a valid institutional email address.';
      case 'primary_requirement':
        return state.primary_requirement
          ? ''
          : 'Please select your primary institutional requirement.';
      case 'contact_number': {
        const raw = state.contact_number.trim();
        if (!raw) return '';
        const digits = raw.replace(/\D/g, '');
        if (!/^[+\d\s\-()]+$/.test(raw) || digits.length < 8 || digits.length > 15) {
          return 'Please enter a valid contact number (at least 8 digits).';
        }
        return '';
      }
      case 'consent_accepted':
        return state.consent_accepted
          ? ''
          : 'Please agree to be contacted regarding this enquiry and acknowledge the Privacy Policy.';
      default:
        return '';
    }
  };

  const handleFieldChange = (name: keyof typeof formState, value: string | boolean) => {
    const nextState = { ...formState, [name]: value };
    setFormState(nextState);
    if (fieldErrors[name]) {
      const err = validateField(name, nextState);
      setFieldErrors((prev) => {
        const copy = { ...prev };
        if (err) copy[name] = err;
        else delete copy[name];
        return copy;
      });
    }
  };

  const handleBlur = (name: keyof typeof formState) => {
    const err = validateField(name);
    setFieldErrors((prev) => {
      const copy = { ...prev };
      if (err) copy[name] = err;
      else delete copy[name];
      return copy;
    });
  };

  const getInputClass = (name: keyof typeof formState, isSelect = false) => {
    const hasErr = Boolean(fieldErrors[name]);
    return `w-full rounded-xl border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition ${
      isSelect ? 'bg-slate-50/40' : 'bg-slate-50/40'
    } ${
      hasErr
        ? 'border-red-400 bg-red-50/30 focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-500/15'
        : 'border-slate-200 focus:bg-white focus:border-[#042ea8] focus:ring-2 focus:ring-[#042ea8]/15'
    }`;
  };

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
    setSubmitError('');

    const validatedFields: (keyof typeof formState)[] = [
      'full_name',
      'designation',
      'institution_name',
      'institution_type',
      'official_email',
      'primary_requirement',
      'contact_number',
      'consent_accepted',
    ];

    const clientErrors: Record<string, string> = {};
    validatedFields.forEach((field) => {
      const err = validateField(field);
      if (err) clientErrors[field] = err;
    });

    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      const firstInvalidKey = validatedFields.find((k) => Boolean(clientErrors[k]));
      if (firstInvalidKey) {
        const el = document.getElementById(firstInvalidKey);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          window.setTimeout(() => el.focus({ preventScroll: true }), 180);
        }
      }
      return;
    }

    setFieldErrors({});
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

      {/* Lusion-Inspired Scroll-Driven Rope Hero */}
      <ContactRopeHero />

      {/* Main Consultation Layout — Clean 2-Column Editorial Pure White Canvas */}
      <section
        id="contact-form"
        className="py-16 sm:py-22 lg:py-26 bg-white scroll-mt-32 border-t border-slate-200/80 [overflow-x:clip]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Sticky Editorial Header, Safeguarding Note & Contact Details */}
            <aside className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start space-y-8">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-subtle">
                  <span className="w-2 h-2 rounded-full bg-[#042ea8]" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#042ea8]">
                    Begin Your Institutional Journey.
                  </span>
                </div>

                <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-950 leading-[1.08]">
                  Request an Institutional Discovery Session.
                </h2>

                <p className="text-base text-slate-600 leading-[1.7]">
                  An initial conversation helps clarify academic priorities, learner development needs,
                  educator requirements, technology readiness and long-term institutional objectives.
                </p>

                <p className="border-l-2 border-[#042ea8] pl-4 text-sm text-slate-600 leading-relaxed">
                  Fields marked with an asterisk (*) are required. No student records or sensitive
                  attachments should be submitted through this enquiry form.
                </p>
              </div>

              {/* What to Expect */}
              <div className="pt-6 border-t border-slate-200 space-y-4">
                <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#042ea8]">
                  What to Expect
                </h3>
                <ul className="space-y-3 text-sm text-slate-700">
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

              {/* Direct Contact Details */}
              <div className="pt-6 border-t border-slate-200 space-y-4">
                <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#042ea8]">
                  Connect With WINSTEPS
                </h3>
                <div className="space-y-3.5 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#042ea8] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-slate-900">General Enquiries</p>
                      <a
                        href={`mailto:${settings.contact_email || 'connect@winsteps.academy'}`}
                        className="text-[#042ea8] hover:text-[#032380] hover:underline break-all transition-colors"
                      >
                        {settings.contact_email || 'connect@winsteps.academy'}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#042ea8] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-slate-900">Institutional Partnerships</p>
                      <a
                        href={`mailto:${settings.partnership_email || 'partnerships@winsteps.academy'}`}
                        className="text-[#042ea8] hover:text-[#032380] hover:underline break-all transition-colors"
                      >
                        {settings.partnership_email || 'partnerships@winsteps.academy'}
                      </a>
                    </div>
                  </div>
                  {settings.official_phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#042ea8] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-slate-900">Telephone</p>
                        <span>{settings.official_phone}</span>
                      </div>
                    </div>
                  )}
                  {settings.official_address && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#042ea8] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-slate-900">Office Address</p>
                        <span>{settings.official_address}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-2 flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-[#042ea8] shrink-0" aria-hidden="true" />
                  <span>Target institutional response window: one business day.</span>
                </div>
              </div>

              {/* Ungated Brochure Download — hidden if URL is empty/unpublished */}
              {settings.brochure_url && (
                <div className="pt-6 border-t border-slate-200 space-y-3">
                  <h3 className="font-heading text-base font-bold text-slate-950">
                    Institutional Partnership Brochure
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Download the WINSTEPS institutional overview for leadership teams, trustees and academic
                    committees.
                  </p>
                  <a
                    href={resolveAssetUrl(settings.brochure_url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-xl bg-[#042ea8] text-white font-semibold text-sm hover:bg-[#032380] active:bg-[#02195c] transition-colors shadow-sm"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download Institutional Partnership Brochure</span>
                  </a>
                </div>
              )}
            </aside>

            {/* Right Column: Clean Minimal White Enquiry Form Card */}
            <div id="consultation-form" className="lg:col-span-7">
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10">
                {confirmationMessage ? (
                  <div
                    role="status"
                    className="rounded-2xl bg-[#EBF0FF]/60 border border-[#042ea8]/20 p-7 space-y-4"
                  >
                    <div className="flex items-center gap-3 text-slate-950 font-heading font-bold text-lg">
                      <VerifiedSeal variant="teal" size="lg" />
                      <span>Institutional Enquiry Received</span>
                    </div>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {confirmationMessage}
                    </p>
                    <button
                      type="button"
                      onClick={() => setConfirmationMessage('')}
                      className="text-xs font-semibold text-[#042ea8] hover:text-[#032380] hover:underline"
                    >
                      Submit another institutional enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {submitError && (
                      <div
                        role="alert"
                        className="rounded-xl bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-sm text-red-800"
                      >
                        <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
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
                        <label htmlFor="full_name" className="block text-sm font-semibold text-slate-900 mb-1.5">
                          Full Name <span className="text-[#042ea8]">*</span>
                        </label>
                        <input
                          id="full_name"
                          name="full_name"
                          type="text"
                          required
                          value={formState.full_name}
                          onChange={(e) => handleFieldChange('full_name', e.target.value)}
                          onBlur={() => handleBlur('full_name')}
                          aria-invalid={Boolean(fieldErrors.full_name)}
                          aria-describedby={fieldErrors.full_name ? 'full_name-error' : undefined}
                          className={getInputClass('full_name')}
                        />
                        {fieldErrors.full_name && (
                          <p id="full_name-error" className="text-red-600 text-xs mt-1.5">
                            {fieldErrors.full_name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="designation" className="block text-sm font-semibold text-slate-900 mb-1.5">
                          Designation <span className="text-[#042ea8]">*</span>
                        </label>
                        <input
                          id="designation"
                          name="designation"
                          type="text"
                          required
                          placeholder="e.g., Principal, Trustee, Academic Director"
                          value={formState.designation}
                          onChange={(e) => handleFieldChange('designation', e.target.value)}
                          onBlur={() => handleBlur('designation')}
                          aria-invalid={Boolean(fieldErrors.designation)}
                          aria-describedby={fieldErrors.designation ? 'designation-error' : undefined}
                          className={getInputClass('designation')}
                        />
                        {fieldErrors.designation && (
                          <p id="designation-error" className="text-red-600 text-xs mt-1.5">
                            {fieldErrors.designation}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="institution_name"
                          className="block text-sm font-semibold text-slate-900 mb-1.5"
                        >
                          Institution Name <span className="text-[#042ea8]">*</span>
                        </label>
                        <input
                          id="institution_name"
                          name="institution_name"
                          type="text"
                          required
                          value={formState.institution_name}
                          onChange={(e) => handleFieldChange('institution_name', e.target.value)}
                          onBlur={() => handleBlur('institution_name')}
                          aria-invalid={Boolean(fieldErrors.institution_name)}
                          aria-describedby={
                            fieldErrors.institution_name ? 'institution_name-error' : undefined
                          }
                          className={getInputClass('institution_name')}
                        />
                        {fieldErrors.institution_name && (
                          <p id="institution_name-error" className="text-red-600 text-xs mt-1.5">
                            {fieldErrors.institution_name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="institution_type"
                          className="block text-sm font-semibold text-slate-900 mb-1.5"
                        >
                          Institution Type <span className="text-[#042ea8]">*</span>
                        </label>
                        <select
                          id="institution_type"
                          name="institution_type"
                          required
                          value={formState.institution_type}
                          onChange={(e) => handleFieldChange('institution_type', e.target.value)}
                          onBlur={() => handleBlur('institution_type')}
                          aria-invalid={Boolean(fieldErrors.institution_type)}
                          aria-describedby={
                            fieldErrors.institution_type ? 'institution_type-error' : undefined
                          }
                          className={getInputClass('institution_type', true)}
                        >
                          <option value="">Select institution type</option>
                          {INSTITUTION_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.institution_type && (
                          <p id="institution_type-error" className="text-red-600 text-xs mt-1.5">
                            {fieldErrors.institution_type}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="official_email"
                          className="block text-sm font-semibold text-slate-900 mb-1.5"
                        >
                          Official Email Address <span className="text-[#042ea8]">*</span>
                        </label>
                        <input
                          id="official_email"
                          name="official_email"
                          type="email"
                          required
                          value={formState.official_email}
                          onChange={(e) => handleFieldChange('official_email', e.target.value)}
                          onBlur={() => handleBlur('official_email')}
                          aria-invalid={Boolean(fieldErrors.official_email)}
                          aria-describedby={
                            fieldErrors.official_email ? 'official_email-error' : undefined
                          }
                          className={getInputClass('official_email')}
                        />
                        {fieldErrors.official_email && (
                          <p id="official_email-error" className="text-red-600 text-xs mt-1.5">
                            {fieldErrors.official_email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="primary_requirement"
                          className="block text-sm font-semibold text-slate-900 mb-1.5"
                        >
                          Primary Institutional Requirement <span className="text-[#042ea8]">*</span>
                        </label>
                        <select
                          id="primary_requirement"
                          name="primary_requirement"
                          required
                          value={formState.primary_requirement}
                          onChange={(e) => handleFieldChange('primary_requirement', e.target.value)}
                          onBlur={() => handleBlur('primary_requirement')}
                          aria-invalid={Boolean(fieldErrors.primary_requirement)}
                          aria-describedby={
                            fieldErrors.primary_requirement ? 'primary_requirement-error' : undefined
                          }
                          className={getInputClass('primary_requirement', true)}
                        >
                          <option value="">Select primary requirement</option>
                          {REQUIREMENT_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.primary_requirement && (
                          <p id="primary_requirement-error" className="text-red-600 text-xs mt-1.5">
                            {fieldErrors.primary_requirement}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact_number"
                          className="block text-sm font-semibold text-slate-900 mb-1.5"
                        >
                          Contact Number
                        </label>
                        <input
                          id="contact_number"
                          name="contact_number"
                          type="tel"
                          value={formState.contact_number}
                          onChange={(e) => handleFieldChange('contact_number', e.target.value)}
                          onBlur={() => handleBlur('contact_number')}
                          aria-invalid={Boolean(fieldErrors.contact_number)}
                          aria-describedby={
                            fieldErrors.contact_number ? 'contact_number-error' : undefined
                          }
                          className={getInputClass('contact_number')}
                        />
                        {fieldErrors.contact_number && (
                          <p id="contact_number-error" className="text-red-600 text-xs mt-1.5">
                            {fieldErrors.contact_number}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="city_state" className="block text-sm font-semibold text-slate-900 mb-1.5">
                          City / State
                        </label>
                        <input
                          id="city_state"
                          name="city_state"
                          type="text"
                          value={formState.city_state}
                          onChange={(e) => handleFieldChange('city_state', e.target.value)}
                          className={getInputClass('city_state')}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="preferred_term"
                          className="block text-sm font-semibold text-slate-900 mb-1.5"
                        >
                          Preferred Academic Term
                        </label>
                        <input
                          id="preferred_term"
                          name="preferred_term"
                          type="text"
                          placeholder="e.g., Academic Year 2027-28"
                          value={formState.preferred_term}
                          onChange={(e) => handleFieldChange('preferred_term', e.target.value)}
                          className={getInputClass('preferred_term')}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="additional_info"
                          className="block text-sm font-semibold text-slate-900 mb-1.5"
                        >
                          Additional Information
                        </label>
                        <textarea
                          id="additional_info"
                          name="additional_info"
                          rows={4}
                          placeholder="Share institutional priorities, learner cohort stages or preferred discovery session timings."
                          value={formState.additional_info}
                          onChange={(e) => handleFieldChange('additional_info', e.target.value)}
                          className={getInputClass('additional_info')}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          id="consent_accepted"
                          name="consent_accepted"
                          type="checkbox"
                          checked={formState.consent_accepted}
                          onChange={(e) => handleFieldChange('consent_accepted', e.target.checked)}
                          onBlur={() => handleBlur('consent_accepted')}
                          aria-invalid={Boolean(fieldErrors.consent_accepted)}
                          className={`mt-1 h-4 w-4 rounded text-[#042ea8] focus:ring-[#042ea8] ${
                            fieldErrors.consent_accepted ? 'border-red-400' : 'border-slate-300'
                          }`}
                        />
                        <span className="text-sm text-slate-700 leading-relaxed">
                          I agree to be contacted regarding this enquiry and acknowledge the{' '}
                          <Link
                            to="/privacy-policy"
                            className="text-[#042ea8] hover:text-[#032380] font-semibold underline underline-offset-2"
                          >
                            Privacy Policy
                          </Link>
                          . <span className="text-[#042ea8]">*</span>
                        </span>
                      </label>
                      {fieldErrors.consent_accepted && (
                        <p className="text-red-600 text-xs mt-1.5">{fieldErrors.consent_accepted}</p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#042ea8] text-white font-semibold text-sm sm:text-base hover:bg-[#032380] active:bg-[#02195c] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-[0_8px_24px_rgba(4,46,168,0.28)]"
                      >
                        {submitting ? (
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Send className="w-4 h-4" aria-hidden="true" />
                        )}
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
