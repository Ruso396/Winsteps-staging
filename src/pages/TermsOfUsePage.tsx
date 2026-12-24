import { LegalClause, LegalEditorialPage } from '../components/legal/LegalEditorialPage';

const TERMS_CLAUSES: LegalClause[] = [
  {
    id: 'acceptance-of-terms',
    number: '01',
    heading: '1. Acceptance of Terms',
    body: (
      <p>
        Access to and use of the WINSTEPS website is subject to these Terms of Use and applicable
        laws. Material presented on this site provides an overview of institutional partnership models
        and proposed capabilities.
      </p>
    ),
  },
  {
    id: 'scope-of-programmes',
    number: '02',
    heading: '2. Scope of Programmes & Proposals',
    body: (
      <p>
        Programmes, Centres of Excellence and delivery outcomes described on this website are subject
        to formal discovery, agreed scope, written institutional agreements and implementation
        conditions. Participation in training or development initiatives does not constitute a
        guarantee of admissions, internships, placements or employment selection.
      </p>
    ),
  },
  {
    id: 'proposed-technology',
    number: '03',
    heading: '3. Proposed Technology',
    body: (
      <p>
        References to WINSTEPS Intelligence represent a proposed digital platform vision and concept
        interface. Proposed technology capabilities are not currently available unless explicitly
        confirmed in a signed institutional agreement.
      </p>
    ),
  },
  {
    id: 'intellectual-property',
    number: '04',
    heading: '4. Intellectual Property',
    body: (
      <p>
        All trademarks, text, frameworks and visual assets published on this website remain the
        property of their respective registered owners and may not be reproduced without written
        permission.
      </p>
    ),
  },
  {
    id: 'contact',
    number: '05',
    heading: '5. Contact',
    body: (
      <p>
        Questions concerning these Terms of Use may be directed to{' '}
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

export function TermsOfUsePage() {
  return (
    <LegalEditorialPage
      seoTitle="Terms of Use | WINSTEPS"
      seoDescription="Terms of Use governing access to the WINSTEPS institutional partnership website."
      canonicalPath="/terms-of-use"
      eyebrow="LEGAL"
      eyebrowSublabel="Legal Governance"
      title="Terms of Use"
      metadataNote="WINSTEPS — An initiative of RK INFOWORK. Subject to final legal counsel verification prior to public launch."
      companionLabel="Privacy Policy"
      companionHref="/privacy-policy"
      clauses={TERMS_CLAUSES}
    />
  );
}
