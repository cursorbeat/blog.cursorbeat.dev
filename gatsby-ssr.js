import React from 'react';
import FilterContextWrapper from './src/utils/FiltersContext';
import { MDXProvider } from '@mdx-js/react';
import { themeCss } from './src/styles/layout/__themes';
import { initThemeScript } from './src/utils/theme';

export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <style key="theme-css" dangerouslySetInnerHTML={{ __html: themeCss }} />,
    <script
      key="theme-init"
      dangerouslySetInnerHTML={{ __html: initThemeScript }}
    />,
  ]);
};

export const wrapRootElement = ({ element }) => (
  <FilterContextWrapper>
    <MDXProvider>{element}</MDXProvider>
  </FilterContextWrapper>
);