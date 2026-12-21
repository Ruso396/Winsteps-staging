import { ReactNode, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Image, FileText, Inbox, Settings, LogOut, ExternalLink } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { adminApi, clearAdminToken, getAdminToken } from '../../services/api';
import { AdminUser } from '../../types';

interface AdminLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

const ADMIN_NAV = [
  { to: '/admin/banners', label: 'Banners & Images', icon: Image },
  { to: '/admin/posts', label: 'Posts & Media', icon: FileText },
  { to: '/admin/enquiries', label: 'Enquiries Pipeline', icon: Inbox },
  { to: '/admin/settings', label: 'Site Settings', icon: Settings },
];

export function AdminLayout({ children, title, subtitle }: AdminLayoutProps) {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      navigate('/admin/login', { replace: true });
      return;
    }

    adminApi
      .me()
      .then((res) => {
        setAdmin(res.admin);
      })
      .catch(() => {
        clearAdminToken();
        navigate('/admin/login', { replace: true });
      })
      .finally(() => {
        setChecking(false);
      });
  }, [navigate]);

  const handleLogout = () => {
    clearAdminToken();
    navigate('/admin/login');
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-softgrey flex items-center justify-center">
        <p className="text-sm font-medium text-navy">Verifying administrator session...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-softgrey flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-navy text-white shrink-0 flex flex-col">
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between lg:block">
          <div className="flex items-center gap-3">
            <BrandMark variant="inverted" className="w-9 h-9 shrink-0" />
            <div>
              <p className="font-heading font-extrabold text-base tracking-tight">WINSTEPS CMS</p>
              <p className="text-[11px] text-slate-300 mt-0.5">Institutional Admin Portal</p>
            </div>
          </div>
          <Link
            to="/"
            className="lg:hidden inline-flex items-center gap-1.5 text-xs text-teal hover:text-white"
          >
            <span>Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto" aria-label="Admin navigation">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-teal text-white font-semibold'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto p-4 border-t border-white/10 hidden lg:block space-y-3">
          {admin && (
            <div className="text-xs">
              <p className="font-semibold text-white truncate">{admin.name}</p>
              <p className="text-slate-300 truncate">{admin.email}</p>
            </div>
          )}
          <div className="flex items-center justify-between gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-slate-200 hover:text-white"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs text-rose-200 hover:text-white"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-xl sm:text-2xl font-bold text-navy">{title}</h1>
            {subtitle && <p className="text-sm text-charcoal/75 mt-1">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-navy hover:bg-softgrey"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
