import React from 'react';
import { graphql } from 'gatsby';
import PropTypes from 'prop-types';
// import Moment from 'react-moment';
import Layout from '../templates/layout';
import Seo from '../utils/Seo';
import TutorialsPageWrapper from '../styles/tutorials/TutorialsPageStyles';
import BlogListing from '../components/index/BlogListing';

const buildSeo = data => ({
  page: `tutorials`,
  title: `Tutorials`,
  description: `This should describe what I'm doing here...`,
  imgUrl: `${data.pageImg.publicURL}`,
  imgAlt: 'cursorbeat logo, mastodon, github icons with @cursorbeat username',
  breadcrumbs: [
    {
      name: `Tutorials`,
      path: `/tutorials`,
    },
  ],
});

const Tutorials = ({ path, data }) => {
  return (
    <Layout path={path}>
      <TutorialsPageWrapper>
        <h1>Tutorials</h1>
        <div className="tutorialsList">
          {data.allMdx.edges.map(({ node }) => (
            <BlogListing key={node.id} data={node} />
          ))}
        </div>
      </TutorialsPageWrapper>
    </Layout>
  );
};

Tutorials.propTypes = {
  path: PropTypes.string.isRequired,
  data: PropTypes.object.isRequired,
};

export default Tutorials;

export const Head = ({ data }) => <Seo seo={buildSeo(data)} />;

export const TUTORIALS_PAGE_QUERY = graphql`
  query TUTORIALS_PAGE_QUERY {
    allMdx(
      filter: { frontmatter: { type: { eq: "tutorial" } } }
      sort: { frontmatter: { date: DESC } }
    ) {
      edges {
        node {
          id
          excerpt(pruneLength: 400)
          frontmatter {
            slug
            title
            date
            type
            tags
          }
        }
      }
    }

    pageImg: file(relativePath: { eq: "CursorBeat.svg" }) {
      publicURL # used for SEO
    }
  }
`;
