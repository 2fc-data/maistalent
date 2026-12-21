import React from "react";
import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  type?: string;
  name?: string;
  robots?: string;
  image?: string;
  jsonLd?: Record<string, unknown>;
  publishedAt?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  canonical,
  type = "website",
  name = "Mais Talent",
  robots,
  image,
  jsonLd,
  publishedAt,
}) => {
  const fullTitle = title ? `${title} | ${name}` : name;
  const defaultDescription =
    "Mais Talent — recrutamento, seleção, treinamento e consultoria de RH em São José do Rio Preto. Gestão de pessoas com foco em resultado para empresas e profissionais.";
  const metaDescription = description || defaultDescription;
  const siteUrl = "https://www.maistalent.com.br";
  const ogImage = image ? `${siteUrl}${image}` : `${siteUrl}/og-image.jpg`;

  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {robots && <meta name="robots" content={robots} />}
      {canonical && <link rel="canonical" href={`${siteUrl}${canonical}`} />}

      {/* Open Graph tags (Facebook) */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:site_name" content={name} />
      <meta property="og:image" content={ogImage} />
      {publishedAt && <meta property="article:published_time" content={publishedAt} />}

      {/* Twitter tags */}
      <meta name="twitter:creator" content="@maistalent" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />

      {/* Structured data */}
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
};
