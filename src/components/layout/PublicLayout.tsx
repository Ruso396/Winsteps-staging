import { ReactNode, useEffect, useState } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { publicApi } from '../../services/api';
import { SiteSettings } from '../../types';

const DEFAULT_SETTINGS: SiteSettings = {
  brochure_url: '',
  contact_email: 'connect@winsteps.academy',
  partnership_email: 'partnerships@winsteps.academy',
  linkedin_url: 'https://www.linkedin.com/company/winsteps-academy',
  show_evidence_module: false,
  official_phone: '',
  official_address: '',
};

interface PublicLayoutProps {
  children: ReactNode;
  settingsOverride?: SiteSettings;
}

export function PublicLayout({ children, settingsOverride }: PublicLayoutProps) {
  const [settings, setSettings] = useState<SiteSettings>(settingsOverride || DEFAULT_SETTINGS);

  useEffect(() => {
    if (settingsOverride) {
      setSettings(settingsOverride);
      return;
    }
    let mounted = true;
    publicApi
      .getPublicSettings()
      .then((res) => {
        if (mounted && res.settings) {
          setSettings(res.settings);
        }
      })
      .catch(() => {
        // Fallback to default public contact details if API is offline
      });
    return () => {
      mounted = false;
    };
  }, [settingsOverride]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-charcoal">
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer settings={settings} />
    </div>
  );
}
