import { LegalClause, LegalEditorialPage } from '../components/legal/LegalEditorialPage';

const PRIVACY_CLAUSES: LegalClause[] = [
  {
    id: 'scope-and-purpose',
    number: '01',
    heading: '1. Scope and Purpose',
    body: (
      <p>
        This Privacy Policy explains how WINSTEPS collects, uses and safeguards business contact
        information submitted by institutional representatives through the winsteps.academy website.
        No student records, minor profiles or academic assessment data are collected or stored on this
        public corporate website.
      </p>
    ),
  },
  {
    id: 'information-collected',
    number: '02',
    heading: '2. Information Collected',
    body: (
      <p>
        When an institutional leader or representative submits a consultation request, the form
        collects name, designation, institution name, institution type, official email address,
        primary institutional requirement, optional telephone number, city or state, preferred
        academic term, additional enquiry notes and explicit consent timestamp.
      </p>
    ),
  },
  {
    id: 'use-of-information',
    number: '03',
    heading: '3. Use of Information',
    body: (
      <p>
        Submitted contact details are used solely to respond to institutional enquiries, coordinate
        discovery sessions, prepare customised partnership proposals and maintain communication records
        in accordance with applicable data protection laws.
      </p>
    ),
  },
  {
    id: 'data-protection-and-retention',
    number: '04',
    heading: '4. Data Protection & Retention',
    body: (
      <p>
        Reasonable administrative and technical controls protect enquiry records against unauthorised
        access or disclosure. Records are retained only for the period required to manage institutional
        discussions or comply with legal obligations.
      </p>
    ),
  },
  {
    id: 'privacy-enquiries',
    number: '05',
    heading: '5. Privacy Enquiries',
    body: (
      <p>
        Institutional representatives wishing to update or request removal of their enquiry contact
        information may write to{' '}
        <a
          href="mailto:connect@winsteps.academy"
          className="text-[#042ea8] hover:text-[#032380] font-semibold underline underline-offset-4 transition-colors"
        >
          connect@winsteps.academy
        </a>
        .
      </p>
    ),
  },
];

export function PrivacyPolicyPage() {
  return (
    <LegalEditorialPage
      seoTitle="Privacy Policy | WINSTEPS"
      seoDescription="Privacy Policy governing institutional consultation enquiries and public website interactions on WINSTEPS."
      canonicalPath="/privacy-policy"
      eyebrow="PRIVACY"
      eyebrowSublabel="Legal Governance"
      title="Privacy Policy"
      metadataNote="WINSTEPS — An initiative of RK INFOWORK. Subject to final legal counsel verification prior to public launch."
      companionLabel="Terms of Use"
      companionHref="/terms-of-use"
      clauses={PRIVACY_CLAUSES}
    />
  );
}
