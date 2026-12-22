// The colors are CSS variables, so the right theme is already there on the
// first paint. gatsby-ssr.js puts themeCss into the <head> of every page and
// src/utils/theme.js decides which theme is active (<html data-theme="...">).
const lightTheme = {
  bgColor: `#f9f9f9`,
  textColor: `#080708`,
  accentColor: `#3289cd`,
  scrolledShadow: `#4d4d4d`,
};

const darkTheme = {
  bgColor: `#1c1c1c`,
  textColor: `#f9f9f9`,
  accentColor: `#90bd33`,
  scrolledShadow: `#0d0d0d`,
};

const toCss = theme =>
  Object.entries(theme)
    .map(([name, value]) => `--${name}:${value};`)
    .join('');

const themeCss = `:root{${toCss(lightTheme)}}:root[data-theme="dark"]{${toCss(darkTheme)}}`;

// passed to the styled-components <ThemeProvider> in ../../templates/layout.js
const theme = {
  transition: '0.37s',
  bgColor: `var(--bgColor)`,
  textColor: `var(--textColor)`,
  accentColor: `var(--accentColor)`,
  scrolledShadow: `var(--scrolledShadow)`,
};

export { theme, themeCss };
