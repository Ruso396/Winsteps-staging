import { Link } from 'react-router-dom';
import { ArrowUpRight, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { SiteSettings } from '../../types';
import { BrandMark } from '../common/BrandMark';

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const contactEmail = settings.contact_email || 'connect@winsteps.academy';
  const partnershipEmail = settings.partnership_email || 'partnerships@winsteps.academy';
  const linkedinUrl = settings.linkedin_url || 'https://www.linkedin.com';

  return (
    <footer className="relative bg-[#0A0A0B] text-neutral-400 border-t border-white/[0.08] overflow-hidden">
      {/* Subtle top neutral ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-56 bg-[radial-gradient(55%_90%_at_50%_0%,rgba(255,255,255,0.045),transparent_72%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Band: Separated Brand Narrative + Primary Discovery CTA */}
        <div className="py-14 sm:py-16 border-b border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
          <div className="space-y-4 max-w-xl">
            <div className="flex flex-wrap items-center gap-4">
              <BrandMark variant="inverted" className="h-10 sm:h-11 w-auto" />
              <span className="sr-only">WINSTEPS</span>
              <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-300">
                An initiative of RK INFOWORK.
              </span>
            </div>

            <p className="font-heading text-base sm:text-lg font-semibold text-white tracking-tight">
              Your Institutional Success Partner.
            </p>

            <p className="text-sm text-neutral-400 leading-[1.7]">
              Transforming Education. Enabling the Future. Human-led, AI-enabled and outcome-driven
              partnerships built around each institution&apos;s academic priorities.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#042ea8] text-sm font-semibold text-white hover:bg-[#032380] active:bg-[#02195c] transition-all duration-200 shadow-[0_10px_30px_-8px_rgba(4,46,168,0.55)] hover:shadow-[0_14px_34px_-8px_rgba(6,69,255,0.55)]"
            >
              <span>Request an Institutional Discovery Session</span>
              <ArrowUpRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Middle Band: Separated Multi-Column Navigation & Contact Surfaces */}
        <div className="py-12 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Primary Navigation */}
          <div className="lg:col-span-3 space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#042ea8]" aria-hidden="true" />
              <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                Institution
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <Link
                  to="/"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/company"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150"
                >
                  Company
                </Link>
              </li>
              <li>
                <Link
                  to="/ecosystem"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150"
                >
                  Our Ecosystem
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Ecosystem Pillars */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#042ea8]" aria-hidden="true" />
              <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                Capabilities &amp; Framework
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <Link
                  to="/ecosystem#learning"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150"
                >
                  Learning &amp; Future Skills
                </Link>
              </li>
              <li>
                <Link
                  to="/ecosystem#career"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150"
                >
                  Career &amp; Industry Connect
                </Link>
              </li>
              <li>
                <Link
                  to="/ecosystem#digital"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150"
                >
                  Digital Learning &amp; Intelligence
                </Link>
              </li>
              <li>
                <Link
                  to="/ecosystem#growth"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150"
                >
                  Institutional Growth &amp; Innovation
                </Link>
              </li>
              <li>
                <Link
                  to="/ecosystem#impact"
                  className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-150"
                >
                  WINSTEPS IMPACT
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Block & Social Icon */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#042ea8]" aria-hidden="true" />
              <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                Connect With WINSTEPS
              </h3>
            </div>

            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${contactEmail}`}
                className="group flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 text-neutral-300 hover:text-white hover:bg-white/[0.06] hover:border-white/[0.18] focus:outline-none transition-all duration-200"
              >
                <span className="w-8 h-8 rounded-lg bg-white/[0.06] group-hover:bg-white/[0.14] flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="w-4 h-4 text-neutral-300 group-hover:text-white" aria-hidden="true" />
                </span>
                <span className="break-all">{contactEmail}</span>
              </a>

              <a
                href={`mailto:${partnershipEmail}`}
                className="group flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 text-neutral-300 hover:text-white hover:bg-white/[0.06] hover:border-white/[0.18] focus:outline-none transition-all duration-200"
              >
                <span className="w-8 h-8 rounded-lg bg-white/[0.06] group-hover:bg-white/[0.14] flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="w-4 h-4 text-neutral-300 group-hover:text-white" aria-hidden="true" />
                </span>
                <span className="break-all">{partnershipEmail}</span>
              </a>

              {settings.official_phone && (
                <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 text-neutral-300">
                  <span className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-neutral-300" aria-hidden="true" />
                  </span>
                  <span>{settings.official_phone}</span>
                </div>
              )}

              {settings.official_address && (
                <div className="flex items-start gap-3 rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 text-neutral-300">
                  <span className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-neutral-300" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed">{settings.official_address}</span>
                </div>
              )}
            </div>

            <div className="pt-1 flex items-center gap-3">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.1] hover:bg-white/[0.16] hover:border-white/[0.24] focus:outline-none text-white transition-all duration-200"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Band: Attribution, Legal Links & Disclaimer */}
        <div className="py-8 border-t border-white/[0.08] space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-neutral-400">
            <p className="font-medium text-neutral-300">
              WINSTEPS | Your Institutional Success Partner. | Transforming Education. Enabling the Future. |
              An initiative of RK INFOWORK.
            </p>
            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <Link
                to="/privacy-policy"
                className="hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms-of-use"
                className="hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white transition-colors"
              >
                Terms of Use
              </Link>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <p className="text-[11px] text-neutral-500 leading-relaxed max-w-5xl">
            Programmes and outcomes are subject to agreed scope and implementation conditions. Proposed
            technology is not currently available unless explicitly confirmed. Legal ownership must reflect the
            actual registered entity.
          </p>
        </div>
      </div>
    </footer>
  );
}
