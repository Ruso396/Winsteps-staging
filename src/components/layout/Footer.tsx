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
    <footer className="bg-navy text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Band 1: Brand Lockup & Discovery Bar */}
        <div className="py-10 md:py-12 border-t border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <BrandMark variant="inverted" className="w-11 h-11 shrink-0" />
            <div>
              <p className="font-heading font-extrabold text-xl text-white tracking-tight">WINSTEPS</p>
              <p className="text-xs sm:text-sm text-slate-300">
                Your Institutional Success Partner.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 border border-white/15 text-sm font-semibold text-white hover:bg-teal-accessible hover:border-teal-accessible transition-colors self-start md:self-auto"
          >
            <span>Request an Institutional Discovery Session</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Band 2: Multi-Column Editorial Grid */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Narrative & Initiative */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Transforming Education. Enabling the Future. Human-led, AI-enabled and outcome-driven
              partnerships built around each institution&apos;s academic priorities.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-[11px] font-semibold uppercase tracking-[0.12em] text-teal">
              <span>An initiative of RK INFOWORK.</span>
            </div>
          </div>

          {/* Primary Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-white">
              Institution
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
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
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-white">
              Capabilities &amp; Framework
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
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

          {/* Verified Contact Block */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-white">
              Connect With WINSTEPS
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                <a href={`mailto:${contactEmail}`} className="hover:text-white transition-colors break-all">
                  {contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${partnershipEmail}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {partnershipEmail}
                </a>
              </li>
              {settings.official_phone && (
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{settings.official_phone}</span>
                </li>
              )}
              {settings.official_address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{settings.official_address}</span>
                </li>
              )}
              <li className="pt-1">
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-teal-accessible text-xs font-semibold text-white transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Band 3: Exact Footer Copy & Legal Governance Bar */}
        <div className="py-8 border-t border-white/10 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-300">
            <p className="font-medium text-slate-200">
              WINSTEPS | Your Institutional Success Partner. | Transforming Education. Enabling the Future. |
              An initiative of RK INFOWORK.
            </p>
            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <Link
                to="/privacy-policy"
                className="hover:text-white underline underline-offset-4 decoration-white/30"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms-of-use"
                className="hover:text-white underline underline-offset-4 decoration-white/30"
              >
                Terms of Use
              </Link>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4 decoration-white/30"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed max-w-5xl">
            Programmes and outcomes are subject to agreed scope and implementation conditions. Proposed
            technology is not currently available unless explicitly confirmed. Legal ownership must reflect the
            actual registered entity.
          </p>
        </div>
      </div>
    </footer>
  );
}
