import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Mail } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/company', label: 'Company' },
  { to: '/ecosystem', label: 'Our Ecosystem' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Institutional Utility Strip (Desktop/Tablet) */}
      <div className="hidden md:block bg-navy text-slate-300 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[11px] tracking-wide">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-white">An initiative of RK INFOWORK</span>
            <span className="text-white/30" aria-hidden="true">
              |
            </span>
            <span>School &amp; Higher Education Institutional Partnerships</span>
          </div>
          <a
            href="mailto:partnerships@winsteps.academy"
            className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-teal" aria-hidden="true" />
            <span>partnerships@winsteps.academy</span>
          </a>
        </div>
      </div>

      {/* Primary Sticky Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[76px]">
            {/* Brand Lockup */}
            <Link
              to="/"
              className="flex items-center gap-3.5 group"
              aria-label="WINSTEPS Home"
              onClick={() => setMobileOpen(false)}
            >
              <BrandMark className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-200 group-hover:-translate-y-0.5" />
              <div className="flex items-center gap-3">
                <span className="font-heading font-extrabold text-lg sm:text-[1.3rem] tracking-tight text-navy">
                  WINSTEPS
                </span>
                <span className="hidden lg:inline-block h-5 w-px bg-slate-200" aria-hidden="true" />
                <span className="hidden lg:inline-block text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-accessible">
                  Institutional Success Partner
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-navy font-semibold'
                        : 'text-charcoal/80 hover:text-navy'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      <span
                        className={`absolute left-0 right-0 -bottom-[1px] h-[2px] rounded-full bg-teal-accessible transition-transform duration-200 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Persistent Desktop CTA + Mobile Menu Toggle */}
            <div className="flex items-center gap-3">
              <Link
                to="/contact"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-teal-accessible transition-colors shadow-subtle group"
              >
                <span>Partner With Us</span>
                <ArrowUpRight
                  className="w-4 h-4 text-teal group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="md:hidden inline-flex items-center justify-center p-2.5 rounded-lg border border-slate-200 text-navy hover:bg-softgrey transition-colors"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="md:hidden border-b border-slate-200 bg-white shadow-card"
        >
          <nav className="px-4 py-5 space-y-1.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-teal-soft text-navy font-semibold border border-teal-accessible/20'
                      : 'text-charcoal hover:bg-softgrey'
                  }`
                }
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 text-teal-accessible" aria-hidden="true" />
              </NavLink>
            ))}

            <div className="pt-3 mt-3 border-t border-slate-100 space-y-3">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3.5 rounded-xl bg-navy text-white text-sm font-semibold hover:bg-teal-accessible transition-colors"
              >
                <span>Partner With Us</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <p className="text-[11px] text-center text-charcoal/70">
                An initiative of RK INFOWORK
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
