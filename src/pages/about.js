import React from 'react';
import PropTypes from 'prop-types';
import { graphql } from 'gatsby';
import Layout from '../templates/layout';
import Seo from '../utils/Seo';
import { DefaultPageWrapper } from '../styles/pages/DefaultStyles';

const buildSeo = data => ({
  page: `about`,
  title: 'About CursorBeat',
  description: `${data.me.childMdx.excerpt}`,
  url: `https://blog.cursorbeat.dev/about`,
  imgUrl: `${data.pageImg?.publicURL ?? ''}`,
  imgAlt: `cursorbeat logo, mastodon, github icons with @cursorbeat username`,
  breadcrumbs: [
    {
      name: `About`,
      path: `/about`,
    },
  ],
});

const About = ({ path, data }) => {
  const { frontmatter } = data.me.childMdx;

  return (
    <Layout path={path}>
      <DefaultPageWrapper>
        <h1>{frontmatter.title}</h1>
        <p>{frontmatter.miniBio}</p>
        <ul>
          {frontmatter.githubURL && (
            <li>
              <a href={frontmatter.githubURL} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
          )}
          {frontmatter.linkedinURL && (
            <li>
              <a href={frontmatter.linkedinURL} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          )}
          {frontmatter.mastodonURL && (
            <li>
              <a href={frontmatter.mastodonURL} target="_blank" rel="noreferrer">
                Mastodon
              </a>
            </li>
          )}
          {frontmatter.email && (
            <li>
              <a href={`mailto:${frontmatter.email}`}>{frontmatter.email}</a>
            </li>
          )}
        </ul>
      </DefaultPageWrapper>
    </Layout>
  );
};

About.propTypes = {
  path: PropTypes.string.isRequired,
  data: PropTypes.object.isRequired,
};

export default About;

export const Head = ({ data }) => <Seo seo={buildSeo(data)} />;

export const ABOUT_PAGE_QUERY = graphql`
  query ABOUT_PAGE_QUERY {
    me: file(relativePath: { eq: "me.md" }) {
      childMdx {
        id
        excerpt(pruneLength: 370)
        frontmatter {
          title
          lastUpdated
          name
          email
          miniBio
          handle
          username
          mastodonURL
          githubURL
          linkedinURL
        }
      }
    }

    pageImg: file(relativePath: { eq: "CursorBeat.svg" }) {
      publicURL
    }
  }
`;
