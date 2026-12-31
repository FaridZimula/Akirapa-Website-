import { Helmet } from "react-helmet-async";
import {
  SITE_CONFIG,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "@/data/siteAEO";
import { detailedServices } from "@/data/detailedServicesData";

const SITE_URL = SITE_CONFIG.url;
const SITE_NAME = SITE_CONFIG.name;
const DEFAULT_OG_IMAGE = `${SITE_URL}${SITE_CONFIG.ogImagePath}`;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  /** Relative path like "/services" or "/blog/my-post-slug" */
  path?: string;
  type?: "website" | "article";
  /** For blog articles */
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
    tags?: string[];
  };
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FAQItem[];
  schemaExtra?: object[];
  noindex?: boolean;
  googleSiteVerification?: string;
}

export const localBusinessSchema = buildOrganizationSchema([
  ...SITE_CONFIG.approvedMassHealthServices.map((s) => `${s} (MassHealth HCBS)`),
  ...detailedServices.map((s) => s.title),
]);

const SEO = ({
  title = `${SITE_NAME} | In-Home Senior Care in Massachusetts`,
  description = SITE_CONFIG.shortSummary,
  keywords = SITE_CONFIG.defaultKeywords,
  image = DEFAULT_OG_IMAGE,
  path = "/",
  type = "website",
  article,
  breadcrumbs,
  faqs,
  schemaExtra = [],
  noindex = false,
  googleSiteVerification,
}: SEOProps) => {
  const pageTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  // Ensure homepage canonical is exactly SITE_URL + "/" to strictly match sitemap.xml,
  // and all other pages have no trailing slash to strictly match sitemap.xml.
  const canonicalUrl =
    normalizedPath === "/" || normalizedPath === ""
      ? `${SITE_URL}/`
      : `${SITE_URL}${normalizedPath.replace(/\/+$/, "")}`;
  const fullImageUrl = image.startsWith("http") ? image : `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`;
  const gscVerificationCode = googleSiteVerification || (import.meta.env.VITE_GOOGLE_SITE_VERIFICATION as string | undefined);

  // Auto-generate BreadcrumbList schema if breadcrumbs are provided
  const breadcrumbSchema = breadcrumbs && breadcrumbs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": crumb.name,
      "item": crumb.path.startsWith("http") ? crumb.path : `${SITE_URL}${crumb.path.startsWith("/") ? crumb.path : `/${crumb.path}`}`
    }))
  } : null;

  // Auto-generate FAQPage schema if faqs are provided
  const faqSchema = faqs && faqs.length > 0 ? buildFaqSchema(faqs) : null;

  // Auto-generate BlogPosting / Article schema if type is article
  const articleSchema = type === "article" && article ? {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": title.replace(` | ${SITE_NAME}`, ""),
    "description": description,
    "image": [fullImageUrl],
    "datePublished": article.publishedTime,
    "dateModified": article.modifiedTime || article.publishedTime,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": canonicalUrl
    },
    "author": {
      "@type": "Person",
      "name": article.author || "Akirapa Home Care Team",
      "jobTitle": "Care Management Specialist",
      "worksFor": {
        "@type": "Organization",
        "name": SITE_NAME
      }
    },
    "publisher": {
      "@type": "Organization",
      "name": SITE_NAME,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/akirapa-logo.png`
      }
    },
    "articleSection": article.section || "Senior Home Care",
    "inLanguage": "en-US"
  } : null;

  // WebSite Schema with Sitelinks SearchBox (from single source of truth)
  const websiteSchema = buildWebsiteSchema();

  // WebPage Schema with Speakable specification for Voice Search & AI Assistants
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    "url": canonicalUrl,
    "name": pageTitle,
    "description": description,
    "isPartOf": {
      "@id": `${SITE_URL}/#website`
    },
    "about": {
      "@type": "MedicalBusiness",
      "@id": `${SITE_URL}/#organization`,
      "name": SITE_NAME
    },
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "h2", ".hero-subtitle", "p"]
    },
    "inLanguage": "en-US"
  };

  return (
    <Helmet>
      {/* Standard Meta */}
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" type="text/plain" href="/llms.txt" title="Akirapa Home Care LLM Summary" />
      <link rel="alternate" type="text/markdown" href="/llms-full.txt" title="Akirapa Home Care Complete AI Knowledge Base" />
      <link rel="alternate" type="application/json" href="/ai-knowledge.json" title="Akirapa Home Care Structured AI Facts" />
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      )}
      {gscVerificationCode && <meta name="google-site-verification" content={gscVerificationCode} />}

      {/* Theme & Mobile App Branding */}
      <meta name="theme-color" content="#561868" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-title" content="Akirapa" />
      <meta name="application-name" content="Akirapa Home Care" />
      <meta name="thumbnail" content={fullImageUrl} />
      <link rel="image_src" href={fullImageUrl} />

      {/* Local & Geographic Targeting for Massachusetts */}
      <meta name="geo.region" content="US-MA" />
      <meta name="geo.placename" content="Burlington, Massachusetts" />
      <meta name="geo.position" content="42.5029;-71.1969" />
      <meta name="ICBM" content="42.5029, -71.1969" />

      {/* Open Graph / Social Sharing */}
      <meta property="og:locale" content="en_US" />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:url" content={canonicalUrl} />

      {/* Article-specific OG */}
      {article?.publishedTime && <meta property="article:published_time" content={article.publishedTime} />}
      {article?.modifiedTime && <meta property="article:modified_time" content={article.modifiedTime} />}
      {article?.author && <meta property="article:author" content={article.author} />}
      {article?.section && <meta property="article:section" content={article.section} />}

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@akirapahomecare" />
      <meta name="twitter:creator" content="@akirapahomecare" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImageUrl} />

      {/* WebSite Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(websiteSchema)}
      </script>

      {/* WebPage & Voice Assistant Speakable Schema */}
      <script type="application/ld+json">
        {JSON.stringify(webPageSchema)}
      </script>

      {/* LocalBusiness Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(localBusinessSchema)}
      </script>

      {/* BreadcrumbList Schema */}
      {breadcrumbSchema && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      )}

      {/* FAQPage Schema */}
      {faqSchema && (
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      )}

      {/* Article Schema */}
      {articleSchema && (
        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
      )}

      {/* Additional Page-Specific Schemas */}
      {schemaExtra.map((schema, index) => (
        <script key={`schema-extra-${index}`} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
