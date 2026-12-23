import React from 'react';
import PropTypes from 'prop-types';
import { graphql } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';
import Layout from './layout';
import Seo from '../utils/Seo';
import { AboutPageWrapper } from '../styles/pages/AboutStyles';
import Github from '../images/svg/GithubSVG';
import Linkedin from '../images/svg/LinkedinSVG';
import Mastodon from '../images/svg/MastodonSVG';

// The text of this page is in content/about.md

const buildSeo = data => ({
  page: `about`,
  title: `About ${data.mdx.frontmatter.name}`,
  description: data.mdx.excerpt,
  url: `https://blog.cursorbeat.dev/about`,
  imgAlt: `cursorbeat logo`,
  breadcrumbs: [
    {
      name: `About`,
      path: `/about`,
    },
  ],
});

const About = ({ path, data, children }) => {
  const {
    title,
    name,
    tagline,
    githubURL,
    linkedinURL,
    mastodonURL,
  } = data.mdx.frontmatter;

  const profiles = [
    { label: 'GitHub', url: githubURL, Icon: Github },
    { label: 'LinkedIn', url: linkedinURL, Icon: Linkedin },
    { label: 'Mastodon', url: mastodonURL, Icon: Mastodon },
  ].filter(({ url }) => url);

  return (
    <Layout path={path}>
      <AboutPageWrapper>
        <div className="intro">
          <GatsbyImage
            className="portrait"
            image={getImage(data.portrait)}
            alt={`photo of ${name}`}
            loading="eager"
          />
          <div>
            <h1>{title}</h1>
            <p>{tagline}</p>
            <ul className="profiles">
              {profiles.map(({ label, url, Icon }) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="me noreferrer">
                    <Icon />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {children}
      </AboutPageWrapper>
    </Layout>
  );
};

About.propTypes = {
  path: PropTypes.string.isRequired,
  data: PropTypes.object.isRequired,
  children: PropTypes.node.isRequired,
};

export default About;

export const Head = ({ data }) => <Seo seo={buildSeo(data)} />;

Head.propTypes = {
  data: PropTypes.object.isRequired,
};

export const ABOUT_PAGE_QUERY = graphql`
  query ABOUT_PAGE_QUERY($id: String!) {
    mdx(id: { eq: $id }) {
      excerpt(pruneLength: 160)
      frontmatter {
        title
        name
        tagline
        githubURL
        linkedinURL
        mastodonURL
      }
    }

    portrait: file(relativePath: { eq: "portrait.png" }) {
      childImageSharp {
        gatsbyImageData(width: 136, layout: FIXED, quality: 85)
      }
    }
  }
`;
