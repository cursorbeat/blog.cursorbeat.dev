import React from 'react';
import Layout from './layout';
import { graphql } from 'gatsby';
import PropTypes from 'prop-types';
import { getImage, GatsbyImage, getSrc } from 'gatsby-plugin-image';
import Seo from '../utils/Seo';
import BlogAuthor from '../components/blog/BlogAuthor';
import BlogPostPageWrapper from '../styles/blog/BlogPostStyles';
import { formatDate } from '../utils/formatDate';

// TODO add next and previous post links

const buildSeo = data => {
  const { type, title, slug, imageAlt } = data.mdx.frontmatter;
  const base = {
    page: type,
    title,
    description: data.mdx.excerpt,
    imgUrl: getSrc(data.file),
    imgAlt: imageAlt,
  };
  if (type === 'blogPost') {
    return {
      ...base,
      url: `https://blog.cursorbeat.dev/blog/${slug}`,
      breadcrumbs: [
        { name: `Blog`, path: `/blog` },
        { name: title, path: `/blog/${slug}` },
      ],
    };
  }
  return {
    ...base,
    url: `https://blog.cursorbeat.dev/tutorials/${slug}`,
    breadcrumbs: [
      { name: `Tutorials`, path: `/tutorials` },
      { name: title, path: `/tutorials/${slug}` },
    ],
  };
};

const BlogPost = ({ path, data, children }) => {
  const {
    title,
    subtitle,
    imageTitle,
    imageAlt,
    date,
  } = data.mdx.frontmatter;

  return (
    <Layout path={path} style={{ textAlign: 'left' }}>
      <BlogPostPageWrapper>
        <h1>{title}</h1>
        <h2>{subtitle}</h2>
        <p className="published">
          Published: {formatDate(date)}
        </p>

        <BlogAuthor />

        {data.file && (
          <GatsbyImage
            image={getImage(data.file)}
            className="mainpostimage"
            style={{ marginBottom: '25px' }}
            alt={imageAlt}
            title={imageTitle}
          />
        )}

        <div className="articelBody">
          {children}
        </div>

        <div className="closing">
          <h3>- CursorBeat.dev Blog</h3>
        </div>
      </BlogPostPageWrapper>
    </Layout>
  );
};

BlogPost.propTypes = {
  path: PropTypes.string.isRequired,
  data: PropTypes.object.isRequired,
  children: PropTypes.node.isRequired,
};

export default BlogPost;

export const Head = ({ data }) => <Seo seo={buildSeo(data)} />;

Head.propTypes = {
  data: PropTypes.object.isRequired,
};

export const BLOG_POST_QUERY = graphql`
  query BLOG_POST_QUERY($slug: String!, $imgRegEx: String) {
    mdx(frontmatter: { slug: { eq: $slug } }) {
      id
      excerpt(pruneLength: 370)
      frontmatter {
        type
        title
        slug
        subtitle
        imageTitle
        imageAlt
        date
        tags
      }
    }

    file(relativePath: { regex: $imgRegEx }) {
      childImageSharp {
        gatsbyImageData(layout: CONSTRAINED)
      }
    }
  }
`;
