const path = require(`path`);

module.exports = {
  siteMetadata: {
    title: `CursorBeat`,
    description: `Blog of CursorBeat.dev`,
    author: `Adrian Grimm`,
    siteUrl: `https://blog.cursorbeat.dev`,
  },

  plugins: [
    {
      resolve: `gatsby-plugin-mdx`,
      options: {
        extensions: [`.mdx`, `.md`],
        gatsbyRemarkPlugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 800,
              backgroundColor: `transparent`,
              quality: 100,
            },
          },
          {
            resolve: `gatsby-remark-prismjs`,
            options: {
              classPrefix: `language-`,
              inlineCodeMarker: null,
              aliases: {},
              showLineNumbers: false,
              noInlineHighlight: false,
              prompt: {
                user: `root`,
                host: `localhost`,
                global: false,
              },
            },
          },
        ],
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `CursorBeat.dev Blog`,
        short_name: `CursorBeat`,
        start_url: `/`,
        background_color: `#000`,
        theme_color: `#353535`,
        display: `standalone`,
        lang: `en`,
        icon: path.join(__dirname, `src`, `images`, `favicon.png`),
      },
    },
    `gatsby-plugin-styled-components`,
    `gatsby-plugin-image`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `src-images`,
        path: path.join(__dirname, `src`, `images`),
        ignore: [`**/\.*`],
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `content`,
        path: path.join(__dirname, `content`),
        ignore: [`**/\.*`],
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `static-images`,
        path: path.join(__dirname, `static`, `content`, `images`),
        ignore: [`**/\.*`],
      },
    },
    {
      resolve: `gatsby-plugin-typography`,
      options: {
        pathToConfigModule: path.join(__dirname, `src`, `utils`, `typography`),
      },
    },
    {
      resolve: `gatsby-plugin-robots-txt`,
      options: {
        host: `https://blog.cursorbeat.dev`,
        sitemap: `https://blog.cursorbeat.dev/sitemap-index.xml`,
        policy: [{ userAgent: `*`, allow: `/` }],
      },
    },
    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        output: `/`,
      },
    },
    `gatsby-plugin-offline`,
    {
      resolve: `gatsby-plugin-feed`,
      options: {
        query: `
          {
            site {
              siteMetadata {
                title
                description
                siteUrl
                site_url: siteUrl
              }
            }
          }
        `,
        feeds: [
          {
            serialize: ({ query: { site, allMdx } }) => {
              return allMdx.nodes.map(node => {
                const section = node.frontmatter.type === `blogPost` ? `blog` : `tutorials`;
                const url = `${site.siteMetadata.siteUrl}/${section}/${node.frontmatter.slug}`;
                return {
                  title: node.frontmatter.title,
                  description: node.excerpt,
                  date: node.frontmatter.date,
                  url,
                  guid: url,
                  custom_elements: [{ 'content:encoded': node.excerpt }],
                };
              });
            },
            query: `
              {
                allMdx(
                  filter: { frontmatter: { type: { in: ["blogPost", "tutorial"] } } }
                  sort: { frontmatter: { date: DESC } }
                ) {
                  nodes {
                    excerpt(pruneLength: 370)
                    frontmatter {
                      title
                      date
                      slug
                      type
                    }
                  }
                }
              }
            `,
            output: `/rss.xml`,
            title: `CursorBeat`,
          },
        ],
      },
    },
  ],
};
