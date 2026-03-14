import React from 'react';

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <button className="theme-toggle" onClick={onToggle} title={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
      <span className="theme-toggle-icon">
        {isDark ? '☀️' : '🌙'}
      </span>
      {isDark ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
}
