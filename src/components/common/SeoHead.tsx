import { Helmet } from 'react-helmet-async';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  includeOrgSchema?: boolean;
  noIndex?: boolean;
}

const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://winsteps.academy';

const ORGANISATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'WINSTEPS',
  alternateName: 'WINSTEPS Academy',
  description:
    'An integrated education technology and institutional development partner for schools and higher education. An initiative of RK INFOWORK.',
  url: SITE_URL,
  email: 'connect@winsteps.academy',
  parentOrganization: {
    '@type': 'Organization',
    name: 'RK INFOWORK',
  },
  sameAs: ['https://www.linkedin.com/company/winsteps-academy'],
};

export function SeoHead({
  title,
  description,
  canonicalPath,
  includeOrgSchema = false,
  noIndex = false,
}: SeoHeadProps) {
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;

  return (
    <Helmet>
      <html lang="en-GB" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {noIndex && <meta name="robots" content="noindex,nofollow" />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="WINSTEPS" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {includeOrgSchema && (
        <script type="application/ld+json">{JSON.stringify(ORGANISATION_SCHEMA)}</script>
      )}
    </Helmet>
  );
}
