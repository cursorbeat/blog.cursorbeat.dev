import React from 'react';
import { graphql } from 'gatsby';
import PropTypes from 'prop-types';
import Layout from './layout';
import Seo from '../utils/Seo';
import { DefaultPageWrapper } from '../styles/pages/DefaultStyles';

const buildSeo = data => ({
  page: data.mdx.frontmatter.type || `page`,
  title: data.mdx.frontmatter.title,
  description: data.mdx.frontmatter.description || data.mdx.excerpt,
  url: `https://blog.cursorbeat.dev/${data.mdx.frontmatter.slug}`,
  imgAlt: `cursorbeat logo`,
  breadcrumbs: [
    {
      name: data.mdx.frontmatter.title,
      path: `/${data.mdx.frontmatter.slug}`,
    },
  ],
});

const Page = ({ path, data, children }) => {
  const { frontmatter } = data.mdx;

  return (
    <Layout path={path}>
      <DefaultPageWrapper>
        <h1>{frontmatter.title}</h1>
        {frontmatter.subtitle && <h2>{frontmatter.subtitle}</h2>}
        {children}
      </DefaultPageWrapper>
    </Layout>
  );
};

Page.propTypes = {
  path: PropTypes.string.isRequired,
  data: PropTypes.object.isRequired,
  children: PropTypes.node.isRequired,
};

export default Page;

export const Head = ({ data }) => <Seo seo={buildSeo(data)} />;

Head.propTypes = {
  data: PropTypes.object.isRequired,
};

export const PAGE_QUERY = graphql`
  query PAGE_QUERY($id: String!) {
    mdx(id: { eq: $id }) {
      id
      excerpt(pruneLength: 370)
      frontmatter {
        title
        subtitle
        description
        slug
        type
        lastUpdated
      }
    }
  }
`;
