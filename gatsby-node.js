const path = require('path');

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions;
  const blogRes = await graphql(`
    query BLOG_POST_PAGES_QUERY {
      allMdx(
        filter: { frontmatter: { type: { eq: "blogPost" } } }
        sort: { frontmatter: { date: DESC } }
      ) {
        nodes {
          id
          internal {
            contentFilePath
          }
          frontmatter {
            slug
            image
          }
        }
      }
    }
  `);

  if (blogRes.errors) throw blogRes.errors;

  const blogPostTemplate = path.resolve(`./src/templates/blogPost.js`);

  blogRes.data.allMdx.nodes.forEach(node => {
    createPage({
      path: `blog/${node.frontmatter.slug}`,
      component: `${blogPostTemplate}?__contentFilePath=${node.internal.contentFilePath}`,
      context: {
        id: node.id,
        slug: node.frontmatter.slug,
        imgRegEx: `/.*(${node.frontmatter.image})$/`,
      },
    });
  });

  const tutorialRes = await graphql(`
    {
      allMdx(
        filter: { frontmatter: { type: { eq: "tutorial" } } }
        sort: { frontmatter: { date: DESC } }
      ) {
        nodes {
          id
          internal {
            contentFilePath
          }
          frontmatter {
            slug
            image
          }
        }
      }
    }
  `);

  if (tutorialRes.errors) throw tutorialRes.errors;

  tutorialRes.data.allMdx.nodes.forEach(node => {
    createPage({
      path: `tutorials/${node.frontmatter.slug}`,
      component: `${blogPostTemplate}?__contentFilePath=${node.internal.contentFilePath}`,
      context: {
        id: node.id,
        slug: node.frontmatter.slug,
        imgRegEx: `/.*(${node.frontmatter.slug}/${node.frontmatter.image})$/`,
      },
    });
  });

  const pageRes = await graphql(`
    {
      allMdx(filter: { frontmatter: { type: { eq: "page" } } }) {
        nodes {
          id
          internal {
            contentFilePath
          }
          frontmatter {
            slug
          }
        }
      }
    }
  `);

  if (pageRes.errors) throw pageRes.errors;

  const pageTemplate = path.resolve(`./src/templates/page.js`);

  pageRes.data.allMdx.nodes.forEach(node => {
    createPage({
      path: node.frontmatter.slug,
      component: `${pageTemplate}?__contentFilePath=${node.internal.contentFilePath}`,
      context: {
        id: node.id,
      },
    });
  });

  // about page, the text is in content/about.md
  const aboutRes = await graphql(`
    {
      file(relativePath: { eq: "about.md" }) {
        childMdx {
          id
          internal {
            contentFilePath
          }
        }
      }
    }
  `);

  if (aboutRes.errors) throw aboutRes.errors;

  const about = aboutRes.data.file.childMdx;
  const aboutTemplate = path.resolve(`./src/templates/about.js`);

  createPage({
    path: `about`,
    component: `${aboutTemplate}?__contentFilePath=${about.internal.contentFilePath}`,
    context: {
      id: about.id,
    },
  });
};

const { createFilePath } = require(`gatsby-source-filesystem`);
exports.onCreateNode = ({ node, actions, getNode }) => {
  const { createNodeField } = actions;
  if (node.internal.type === `Mdx`) {
    const value = createFilePath({ node, getNode });
    createNodeField({
      name: `slug`,
      node,
      value,
    });
  }
};