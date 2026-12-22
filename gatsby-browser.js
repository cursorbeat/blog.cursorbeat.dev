import React from 'react';
import ThemeContextWrapper from './src/utils/ThemeContext';
import FilterContextWrapper from './src/utils/FiltersContext';
import { MDXProvider } from '@mdx-js/react';

import '@fontsource/montserrat/latin-400.css';
import '@fontsource/montserrat/latin-800.css';
import '@fontsource/open-sans/latin-300.css';
import '@fontsource/open-sans/latin-400.css';

require('prismjs/themes/prism-tomorrow.css');

export const wrapRootElement = ({ element }) => (
  <ThemeContextWrapper>
    <FilterContextWrapper>
      <MDXProvider>{element}</MDXProvider>
    </FilterContextWrapper>
  </ThemeContextWrapper>
);