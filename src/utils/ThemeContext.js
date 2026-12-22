import React, { useCallback, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { lightTheme, darkTheme } from '../styles/layout/__themes';
import { ThemeContext } from './index';

const STORAGE_KEY = 'theme';

// localStorage throws when the browser blocks site data
const readSavedTheme = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'dark' || saved === 'light' ? saved : null;
  } catch {
    return null;
  }
};

const saveTheme = name => {
  try {
    window.localStorage.setItem(STORAGE_KEY, name);
  } catch {
    // the choice then only lasts until the page is reloaded
  }
};

// ? provider component wraps entire app in gatsby-browser.js
const ThemeContextWrapper = ({ children }) => {
  // the server always renders the light theme, the effect below corrects it
  const [themeName, setThemeName] = useState('light');

  // the visitor's own choice wins, otherwise follow the system setting
  useEffect(() => {
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = () =>
      setThemeName(readSavedTheme() ?? (systemDark.matches ? 'dark' : 'light'));

    applyTheme();
    systemDark.addEventListener('change', applyTheme);
    return () => systemDark.removeEventListener('change', applyTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = themeName === 'light' ? 'dark' : 'light';
    saveTheme(next);
    setThemeName(next);
  }, [themeName]);

  const value = useMemo(
    () => ({
      currentTheme: themeName === 'dark' ? darkTheme : lightTheme,
      transition: '0.5s',
      toggleTheme,
    }),
    [themeName, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

ThemeContextWrapper.propTypes = {
  children: PropTypes.node,
};

export default ThemeContextWrapper;
