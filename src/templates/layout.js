import React, { useContext, useState } from 'react';
import { ThemeContext } from '../utils';
import { ThemeProvider } from 'styled-components';
import PropTypes from 'prop-types';

import { LayoutWrapper } from '../styles/layout/LayoutStyles';
import Header from '../components/layout/Header';
import ThemeToggleBtn from '../components/layout/ThemeToggleBtn';
import Footer from '../components/layout/Footer';
import MobileNav from '../components/layout/MobileNav';

const Layout = ({ children, path }) => {
  // subscribes to value from ../utils/ThemeContext.js and
  // gives current theme to styled-components <ThemeProvider>
  const theme = useContext(ThemeContext);
  const [mobileNavIsOpen, toggleMobileNav] = useState(false);

  const mobileNavAction = () => {
    toggleMobileNav(prev => !prev);
  };

  return (
    <ThemeProvider theme={theme.currentTheme}>
      <LayoutWrapper>
        <div style={{ position: 'absolute', top: '0', zIndex: '1' }}>
          <Header />
          <MobileNav
            mobileNavIsOpen={mobileNavIsOpen}
            action={mobileNavAction}
          />
        </div>

        <main>{children}</main>

        <ThemeToggleBtn />
        <Footer path={path} />
      </LayoutWrapper>
    </ThemeProvider>
  );
};

Layout.propTypes = {
  path: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default Layout;
