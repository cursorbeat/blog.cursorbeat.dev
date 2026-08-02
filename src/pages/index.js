import React from 'react';
import { Link, graphql } from 'gatsby';
import PropTypes from 'prop-types';
import Layout from '../templates/layout';
import Seo from '../utils/Seo';
import { IndexPageWrapper } from '../styles/index/IndexStyles';
import BlogListing from '../components/index/BlogListing';

import Mastodon from '../images/svg/MastodonSVG';
import Instagram from '../images/svg/InstagramSVG';
import Linkedin from '../images/svg/LinkedinSVG';
import Github from '../images/svg/GithubSVG';
import Arrow from '../images/svg/DownArrowSVG';

const buildSeo = data => ({
  page: `index`,
  title: '',
  description: `${data.me.childMdx.frontmatter.miniBio}`,
  url: `https://blog.cursorbeat.dev/`,
  imgUrl: `${data.pageImg.publicURL}`,
  imgAlt: 'cursorbeat logo, mastodon, github icons with @cursorbeat username',
  breadcrumbs: [],
});

const Index = ({ path, data }) => {
  const {
    miniBio,
    mastodonURL,
    githubURL,
    linkedinURL,
  } = data.me.childMdx.frontmatter;

  return (
    <Layout path={path}>
      <IndexPageWrapper>
        <div className="indexIntro">
          <h1>
            This is the Cursorbeat.dev Blog,
            <br />- by Adrian Grimm.
          </h1>
          <ul className="introSocialLinks">
            <li>
              <a
                target="_blank"
                href={mastodonURL}
                rel="noreferrer"
                aria-label="Adrian Grimm's Mastodon profile"
              >
                <Mastodon />
              </a>
            </li>            
            {/* <li>
              <a
                target="_blank"
                href={facebookURL}
                rel="noreferrer"
                aria-label="Adrian's Facebook page"
              >
                <Facebook />
              </a>
            </li> */}
            <li>
              <a
                target="_blank"
                href={linkedinURL}
                rel="noreferrer"
                aria-label="Adrian Grimm's linkedin profile"
              >
                <Linkedin />
              </a>
            </li>
            <li>
              <a
                target="_blank"
                href={githubURL}
                rel="noreferrer"
                aria-label="Cursorbeat's Github page"
              >
                <Github />
              </a>
            </li>
          </ul>
        </div>

        <div className="downArrowLink">
          <a
            href="#recentPublications"
            aria-label="scroll down to recent publications section"
            style={{ height: '50px', width: '50px' }}
          >
            <Arrow />
          </a>
        </div>

        {/* Blog posts */}
        <div id="recentPublications">
          <h1>All Recent Publications</h1>

          {data.allMdx.edges.map(({ node }) => (
            <BlogListing key={node.id} data={node} />
          ))}
        </div>
      </IndexPageWrapper>
    </Layout>
  );
};

Index.propTypes = {
  path: PropTypes.string.isRequired,
  data: PropTypes.object.isRequired,
};

export default Index;

export const Head = ({ data }) => <Seo seo={buildSeo(data)} />;

export const INDEX_POSTS_QUERY = graphql`
  query INDEX_POSTS_QUERY {
    # all blog posts, sorted by most recent
    allMdx(
      sort: { frontmatter: { date: DESC } }
      filter: { frontmatter: { type: { in: ["blogPost", "tutorial"] } } }
    ) {
      edges {
        node {
          id
          frontmatter {
            date
            title
            slug
            subtitle
            tags
            type
          }
          excerpt(pruneLength: 300)
        }
      }
    }

    # social links from about markdown file
    me: file(relativePath: { eq: "me.md" }) {
      childMdx {
        id
        frontmatter {
          email
          phone
          handle
          miniBio
          username
          githubURL
          linkedinURL
          mastodonURL
        }
      }
    }

    pageImg: file(relativePath: { eq: "CursorBeat.svg" }) {
      publicURL # used for SEO
    }
  }
`;
