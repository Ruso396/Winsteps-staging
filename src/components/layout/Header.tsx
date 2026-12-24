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
    <header className="fixed top-0 inset-x-0 z-40 bg-transparent shadow-none pointer-events-none">
      <a href="#main-content" className="skip-link pointer-events-auto">
        Skip to main content
      </a>

      {/* Top Blue Utility Strip (Desktop/Tablet) */}
      <div className="hidden md:block bg-[#042ea8] text-white pointer-events-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[11px] tracking-wide">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-white">
              An initiative of RK INFOWORK
            </span>
            <span className="text-white/40" aria-hidden="true">
              |
            </span>
            <span className="text-blue-100">
              School &amp; Higher Education Institutional Partnerships
            </span>
          </div>
          <a
            href="mailto:partnerships@winsteps.academy"
            className="inline-flex items-center gap-1.5 text-white hover:text-blue-100 transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-white" aria-hidden="true" />
            <span>partnerships@winsteps.academy</span>
          </a>
        </div>
      </div>

      {/* Floating Rounded Main Header — No white background strip around it */}
      <div className="w-full bg-transparent px-3 sm:px-6 lg:px-8 pt-3 pb-0">
        <div className="max-w-7xl mx-auto">
          <div className="pointer-events-auto bg-white/95 backdrop-blur-md border border-[#042ea8]/15 rounded-full shadow-[0_8px_30px_rgba(4,46,168,0.08)] px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between transition-all">
            {/* Brand Lockup */}
            <Link
              to="/"
              className="flex items-center gap-3 group shrink-0"
              aria-label="WINSTEPS Home"
              onClick={() => setMobileOpen(false)}
            >
              <BrandMark
                src="/assets/images/Winsteps-Logo-final-01-transparent.png"
                width={1200}
                height={575}
                className="h-11 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:-translate-y-0.5"
              />
              <span className="sr-only">WINSTEPS</span>
              <span
                className="hidden xl:inline-block h-6 w-px bg-slate-200"
                aria-hidden="true"
              />
              <span className="hidden xl:inline-block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#042ea8]">
                Institutional Success Partner
              </span>
            </Link>

            {/* Desktop Navigation (Pill Track) */}
            <nav
              className="hidden md:flex items-center gap-1 bg-slate-50/90 border border-slate-200/70 rounded-full p-1"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-full text-sm transition-all duration-200 ${
                      isActive
                        ? 'bg-[#042ea8] text-white font-semibold shadow-sm'
                        : 'text-slate-700 hover:text-[#042ea8] hover:bg-white font-medium'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Persistent Desktop CTA + Mobile Menu Toggle */}
            <div className="flex items-center gap-2.5">
              <Link
                to="/contact"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#042ea8] text-white text-sm font-semibold hover:bg-[#032380] active:bg-[#02195c] transition-all duration-200 shadow-[0_4px_14px_rgba(4,46,168,0.28)] hover:shadow-[0_8px_24px_rgba(4,46,168,0.32)] group"
              >
                <span>Partner With Us</span>
                <ArrowUpRight
                  className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="md:hidden inline-flex items-center justify-center p-2.5 rounded-full border border-[#042ea8]/20 text-[#042ea8] bg-blue-50/60 hover:bg-blue-50 transition-colors"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                aria-label={
                  mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
                }
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="pointer-events-auto md:hidden mx-3 mt-2 rounded-3xl border border-[#042ea8]/15 bg-white shadow-[0_12px_36px_rgba(4,46,168,0.12)] overflow-hidden"
        >
          <nav className="px-4 py-5 space-y-1.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-3 rounded-2xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-[#042ea8] font-semibold border border-[#042ea8]/20'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#042ea8]'
                  }`
                }
              >
                <span>{item.label}</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#042ea8]"
                  aria-hidden="true"
                />
              </NavLink>
            ))}

            <div className="pt-3 mt-3 border-t border-slate-100 space-y-3">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3.5 rounded-full bg-[#042ea8] text-white text-sm font-semibold hover:bg-[#032380] active:bg-[#02195c] transition-all duration-200 shadow-[0_4px_14px_rgba(4,46,168,0.28)] hover:shadow-[0_8px_24px_rgba(4,46,168,0.32)]"
              >
                <span>Partner With Us</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <p className="text-[11px] text-center text-slate-500">
                An initiative of RK INFOWORK
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}