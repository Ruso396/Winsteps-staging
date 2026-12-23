import { PublicLayout } from '../components/layout/PublicLayout';
import { SeoHead } from '../components/common/SeoHead';
import { VerifiedSeal } from '../components/common/VerifiedSeal';

export function TermsOfUsePage() {
  return (
    <PublicLayout>
      <SeoHead
        title="Terms of Use | WINSTEPS"
        description="Terms of Use governing access to the WINSTEPS institutional partnership website."
        canonicalPath="/terms-of-use"
      />

      <section className="bg-navy bg-institutional-grid text-white pt-[116px] pb-14 sm:pt-[132px] sm:pb-16 md:pt-[168px] border-b border-navy-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
            <VerifiedSeal variant="onDark" size="sm" />
            <span>Legal Governance</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">Terms of Use</h1>
          <p className="text-sm text-slate-300">
            WINSTEPS — An initiative of RK INFOWORK. Subject to final legal counsel verification prior to
            public launch.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-charcoal/90 leading-[1.7]">
          <div className="space-y-3 pb-6 border-b border-slate-100">
            <h2 className="font-heading text-xl font-bold text-navy">1. Acceptance of Terms</h2>
            <p>
              Access to and use of the WINSTEPS website is subject to these Terms of Use and applicable
              laws. Material presented on this site provides an overview of institutional partnership models
              and proposed capabilities.
            </p>
          </div>

          <div className="space-y-3 pb-6 border-b border-slate-100">
            <h2 className="font-heading text-xl font-bold text-navy">2. Scope of Programmes &amp; Proposals</h2>
            <p>
              Programmes, Centres of Excellence and delivery outcomes described on this website are subject
              to formal discovery, agreed scope, written institutional agreements and implementation
              conditions. Participation in training or development initiatives does not constitute a guarantee
              of admissions, internships, placements or employment selection.
            </p>
          </div>

          <div className="space-y-3 pb-6 border-b border-slate-100">
            <h2 className="font-heading text-xl font-bold text-navy">3. Proposed Technology</h2>
            <p>
              References to WINSTEPS Intelligence represent a proposed digital platform vision and concept
              interface. Proposed technology capabilities are not currently available unless explicitly
              confirmed in a signed institutional agreement.
            </p>
          </div>

          <div className="space-y-3 pb-6 border-b border-slate-100">
            <h2 className="font-heading text-xl font-bold text-navy">4. Intellectual Property</h2>
            <p>
              All trademarks, text, frameworks and visual assets published on this website remain the
              property of their respective registered owners and may not be reproduced without written
              permission.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-navy">5. Contact</h2>
            <p>
              Questions concerning these Terms of Use may be directed to{' '}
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
