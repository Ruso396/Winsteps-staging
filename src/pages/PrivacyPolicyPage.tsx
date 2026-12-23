import { PublicLayout } from '../components/layout/PublicLayout';
import { SeoHead } from '../components/common/SeoHead';
import { VerifiedSeal } from '../components/common/VerifiedSeal';

export function PrivacyPolicyPage() {
  return (
    <PublicLayout>
      <SeoHead
        title="Privacy Policy | WINSTEPS"
        description="Privacy Policy governing institutional consultation enquiries and public website interactions on WINSTEPS."
        canonicalPath="/privacy-policy"
      />

      <section className="bg-navy bg-institutional-grid text-white pt-[116px] pb-14 sm:pt-[132px] sm:pb-16 md:pt-[168px] border-b border-navy-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
            <VerifiedSeal variant="onDark" size="sm" />
            <span>Legal Governance</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">Privacy Policy</h1>
          <p className="text-sm text-slate-300">
            WINSTEPS — An initiative of RK INFOWORK. Subject to final legal counsel verification prior to
            public launch.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-charcoal/90 leading-[1.7]">
          <div className="space-y-3 pb-6 border-b border-slate-100">
            <h2 className="font-heading text-xl font-bold text-navy">1. Scope and Purpose</h2>
            <p>
              This Privacy Policy explains how WINSTEPS collects, uses and safeguards business contact
              information submitted by institutional representatives through the winsteps.academy website.
              No student records, minor profiles or academic assessment data are collected or stored on this
              public corporate website.
            </p>
          </div>

          <div className="space-y-3 pb-6 border-b border-slate-100">
            <h2 className="font-heading text-xl font-bold text-navy">2. Information Collected</h2>
            <p>
              When an institutional leader or representative submits a consultation request, the form collects
              name, designation, institution name, institution type, official email address, primary
              institutional requirement, optional telephone number, city or state, preferred academic term,
              additional enquiry notes and explicit consent timestamp.
            </p>
          </div>

          <div className="space-y-3 pb-6 border-b border-slate-100">
            <h2 className="font-heading text-xl font-bold text-navy">3. Use of Information</h2>
            <p>
              Submitted contact details are used solely to respond to institutional enquiries, coordinate
              discovery sessions, prepare customised partnership proposals and maintain communication records
              in accordance with applicable data protection laws.
            </p>
          </div>

          <div className="space-y-3 pb-6 border-b border-slate-100">
            <h2 className="font-heading text-xl font-bold text-navy">4. Data Protection &amp; Retention</h2>
            <p>
              Reasonable administrative and technical controls protect enquiry records against unauthorised
              access or disclosure. Records are retained only for the period required to manage institutional
              discussions or comply with legal obligations.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-navy">5. Privacy Enquiries</h2>
            <p>
              Institutional representatives wishing to update or request removal of their enquiry contact
              information may write to{' '}
              <a href="mailto:connect@winsteps.academy" className="text-[#042ea8] hover:text-[#032380] font-semibold underline transition-colors">
                connect@winsteps.academy
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
