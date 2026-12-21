import { FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, AlertCircle, ArrowLeft } from 'lucide-react';
import { adminApi, getAdminToken, setAdminToken } from '../../services/api';
import { SeoHead } from '../../components/common/SeoHead';
import { BrandMark } from '../../components/common/BrandMark';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (getAdminToken()) {
      navigate('/admin/enquiries', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await adminApi.login(email.trim(), password);
      setAdminToken(res.token);
      navigate('/admin/enquiries', { replace: true });
    } catch (err) {
      const eObj = err as Error;
      setError(eObj.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-softgrey flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <SeoHead
        title="Admin Sign In | WINSTEPS CMS"
        description="Protected WINSTEPS Admin CMS login."
        canonicalPath="/admin/login"
        noIndex
      />

      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="text-center">
          <div className="inline-flex justify-center">
            <BrandMark className="w-12 h-12 shadow-card" />
          </div>
          <h1 className="mt-4 font-heading text-2xl font-bold text-navy">WINSTEPS Admin CMS</h1>
          <p className="mt-1 text-sm text-charcoal/80">
            Sign in to manage banners, evidence modules, media and consultation enquiries.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-card">
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl bg-rose-50 border border-rose-200 p-3.5 flex items-start gap-2.5 text-sm text-rose-900"
            >
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-sm font-semibold text-navy mb-1.5">
                Administrator Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@winsteps.academy"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal focus:border-teal-accessible"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-sm font-semibold text-navy mb-1.5">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-charcoal focus:border-teal-accessible"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-navy text-white font-semibold text-sm hover:bg-teal-accessible disabled:opacity-60 transition-colors"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>{loading ? 'Signing In...' : 'Sign In to CMS'}</span>
            </button>
          </form>
        </div>

        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-accessible hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Return to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
