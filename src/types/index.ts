export interface BannerItem {
  id: number;
  page_key: string;
  section_key: string;
  eyebrow: string | null;
  title: string;
  subtitle: string | null;
  cta_label: string | null;
  cta_link: string | null;
  image_url: string | null;
  alt_text: string | null;
  is_active: number;
  updated_at?: string;
}

export type PostCategory =
  | 'poster'
  | 'case_study'
  | 'evidence_card'
  | 'school_card'
  | 'higher_ed_card'
  | 'leadership';

export interface PostMediaItem {
  id: number;
  category: PostCategory;
  title: string;
  summary: string;
  image_url: string | null;
  alt_text: string | null;
  metric_label: string | null;
  attribution: string | null;
  display_order: number;
  is_published: number;
  created_at?: string;
  updated_at?: string;
}

export interface SiteSettings {
  brochure_url: string;
  contact_email: string;
  partnership_email: string;
  linkedin_url: string;
  show_evidence_module: boolean;
  official_phone?: string;
  official_address?: string;
}

export type EnquiryStatus =
  | 'new'
  | 'contacted'
  | 'qualified'
  | 'discovery'
  | 'proposal'
  | 'negotiation'
  | 'confirmed'
  | 'closed'
  | 'enrolled';

export interface EnquiryStatusOption {
  value: EnquiryStatus;
  label: string;
}

export interface EnquiryRecord {
  id: number;
  full_name: string;
  designation: string | null;
  institution_name: string;
  institution_type: string;
  official_email: string | null;
  primary_requirement: string;
  contact_number: string | null;
  city_state: string | null;
  preferred_term: string | null;
  additional_info: string | null;
  consent_accepted: number | null;
  consent_timestamp: string | null;
  source_utm: string | null;
  status: EnquiryStatus;
  created_at: string | null;
  // Legacy / camelCase fallback fields accepted during normalisation
  name?: string | null;
  school_name?: string | null;
  coordinator_name?: string | null;
  enquiry_type?: string | null;
  email?: string | null;
  phone?: string | null;
  city?: string | null;
  interested_programme?: string | null;
  preferred_mode?: string | null;
  message?: string | null;
  institutionName?: string | null;
  institutionType?: string | null;
  fullName?: string | null;
  officialEmail?: string | null;
  primaryRequirement?: string | null;
  preferredTerm?: string | null;
  contactNumber?: string | null;
  cityState?: string | null;
  additionalInfo?: string | null;
  consentTimestamp?: string | null;
  consentAccepted?: number | boolean | null;
  sourceUtm?: string | null;
  createdAt?: string | null;
}

export interface HomeContentResponse {
  banners: BannerItem[];
  posts: PostMediaItem[];
  school_cards: PostMediaItem[];
  higher_ed_cards: PostMediaItem[];
  case_studies: PostMediaItem[];
  evidence_cards: PostMediaItem[];
  settings: SiteSettings;
}

export interface CompanyContentResponse {
  banners: BannerItem[];
  leadership: PostMediaItem[];
  settings: SiteSettings;
}

export interface EcosystemContentResponse {
  banners: BannerItem[];
  settings: SiteSettings;
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
}
