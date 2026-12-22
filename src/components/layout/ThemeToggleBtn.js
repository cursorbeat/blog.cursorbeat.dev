import React from 'react';
import { toggleTheme } from '../../utils/theme';
import lightbulbIcon from '../../images/lightbulb.svg';

const ThemeToggleBtn = () => {
  return (
    <button
      id="themeToggleBtn"
      onClick={toggleTheme}
      aria-label="toggle dark and light theme"
    >
      <img src={lightbulbIcon} alt="lightbulb icon" />
    </button>
  );
};

export default ThemeToggleBtn;
