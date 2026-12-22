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
    <footer className="bg-[#111111] text-neutral-400 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Multi-Column Grid */}
        <div className="py-14 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand, Narrative & Discovery CTA */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <div className="flex flex-col items-start gap-3">
              <BrandMark variant="inverted" className="h-10 sm:h-11 w-auto" />
              <span className="sr-only">WINSTEPS</span>
              <p className="text-sm font-medium text-neutral-300">
                Your Institutional Success Partner.
              </p>
            </div>

            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Transforming Education. Enabling the Future. Human-led, AI-enabled and outcome-driven
              partnerships built around each institution&apos;s academic priorities.
            </p>

            <div className="inline-flex items-center px-3 py-1.5 rounded-md bg-neutral-900 border border-neutral-800 text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-300">
              <span>An initiative of RK INFOWORK.</span>
            </div>

            <div className="pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0645ff] text-sm font-semibold text-white hover:bg-[#0537cc] active:bg-[#042ea8] transition-colors shadow-subtle"
              >
                <span>Request an Institutional Discovery Session</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Primary Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading text-sm font-semibold tracking-wide text-white">
              Institution
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/company" className="hover:text-white transition-colors">
                  Company
                </Link>
              </li>
              <li>
                <Link to="/ecosystem" className="hover:text-white transition-colors">
                  Our Ecosystem
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Ecosystem Pillars */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-sm font-semibold tracking-wide text-white">
              Capabilities &amp; Framework
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <Link to="/ecosystem#learning" className="hover:text-white transition-colors">
                  Learning &amp; Future Skills
                </Link>
              </li>
              <li>
                <Link to="/ecosystem#career" className="hover:text-white transition-colors">
                  Career &amp; Industry Connect
                </Link>
              </li>
              <li>
                <Link to="/ecosystem#digital" className="hover:text-white transition-colors">
                  Digital Learning &amp; Intelligence
                </Link>
              </li>
              <li>
                <Link to="/ecosystem#growth" className="hover:text-white transition-colors">
                  Institutional Growth &amp; Innovation
                </Link>
              </li>
              <li>
                <Link to="/ecosystem#impact" className="hover:text-white transition-colors">
                  WINSTEPS IMPACT
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Block & Social Icon */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-sm font-semibold tracking-wide text-white">
              Connect With WINSTEPS
            </h3>
            <ul className="space-y-3.5 text-sm text-neutral-400">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" aria-hidden="true" />
                <a href={`mailto:${contactEmail}`} className="hover:text-white transition-colors break-all">
                  {contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${partnershipEmail}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {partnershipEmail}
                </a>
              </li>
              {settings.official_phone && (
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{settings.official_phone}</span>
                </li>
              )}
              {settings.official_address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{settings.official_address}</span>
                </li>
              )}
              <li className="pt-2">
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-neutral-800 hover:bg-[#0645ff] text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Subtle Divider & Bottom Attribution / Legal Bar */}
        <div className="py-8 border-t border-neutral-800 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-neutral-400">
            <p className="font-medium text-neutral-300">
              WINSTEPS | Your Institutional Success Partner. | Transforming Education. Enabling the Future. |
              An initiative of RK INFOWORK.
            </p>
            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <Link
                to="/privacy-policy"
                className="hover:text-white underline underline-offset-4 decoration-neutral-700 hover:decoration-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms-of-use"
                className="hover:text-white underline underline-offset-4 decoration-neutral-700 hover:decoration-white transition-colors"
              >
                Terms of Use
              </Link>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4 decoration-neutral-700 hover:decoration-white transition-colors"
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
