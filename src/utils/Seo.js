import React from 'react';
import PropTypes from 'prop-types';
import { useStaticQuery, graphql } from 'gatsby';

// shown by apps when a link is shared, for pages without their own image
// (most apps do not display SVGs)
const DEFAULT_IMG = '/content/images/link-preview.jpg';

const Seo = ({ seo }) => {
  const data = useStaticQuery(graphql`
    query SEO_QUERY {
      me: file(relativePath: { eq: "me.md" }) {
        childMdx {
          frontmatter {
            miniBio
            email
            phone
            url
            handle
            mastodonURL
            linkedinURL
          }
        }
      }
    }
  `);

  const {
    miniBio,
    email,
    url,
    mastodonURL,
    linkedinURL,
  } = data.me.childMdx.frontmatter;

  const breadcrumbs = seo.breadcrumbs.map((item, index) => {
    return {
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${url}${item.path}`,
    };
  });

  const pageTitle = seo.title ? `${seo.title} | CursorBeat` : 'CursorBeat';
  const ogTitle = seo.title ? `${seo.title} | CursorBeat.dev Blog` : 'CursorBeat.dev Blog';

  // same form as in the sitemap: always with a trailing slash
  const canonicalUrl = `${seo.url.replace(/\/+$/, '')}/`;

  const imgUrl = `${url}${seo.imgUrl || DEFAULT_IMG}`;

  return (
    <>
      <title>{pageTitle}</title>
      <meta name="description" content={seo.description} />
      {seo.page !== '404' && <link rel="canonical" href={canonicalUrl} />}
      <link rel="me" href={mastodonURL} />

      {/* Open Graph meta tags */}
      <meta property="og:title" content={ogTitle} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imgUrl} />
      <meta
        property="og:type"
        content={
          seo.page === 'blogPost' || seo.page === 'tutorial'
            ? 'article'
            : 'website'
        }
      />

      {/* Twitter Card meta tags */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content={ogTitle} />
      <meta property="twitter:description" content={seo.description} />
      <meta property="twitter:image" content={imgUrl} />
      <meta property="twitter:image:alt" content={seo.imgAlt} />

      {/* Person Schema.org markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          email: `mailto:${email}`,
          image: '',
          jobTitle: 'Software-Developer',
          name: 'Adrian Grimm',
          description: `${miniBio}`,
          birthPlace: 'Germany',
          birthDate: '1987',
          gender: 'male',
          nationality: 'Germany',
          url: `${url}`,
          sameAs: [
            `${mastodonURL}`,
            `${linkedinURL}`,
          ],
        })}
      </script>

      {/* Breadcrumbs Schema.org markup — only on non-index pages */}
      {seo.page !== 'index' && (
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: breadcrumbs,
          })}
        </script>
      )}
    </>
  );
};

Seo.propTypes = {
  seo: PropTypes.object.isRequired,
};

export default Seo;
