import React from 'react';
import { CATEGORIES, CATEGORY_EMOJIS } from '../data/sampleRecipes';
import ThemeToggle from './ThemeToggle';

export default function Sidebar({ recipes, favCount, currentPath, onNavigate, theme, onToggleTheme }) {
  // Count recipes per category
  const categoryCounts = {};
  recipes.forEach((r) => {
    categoryCounts[r.category] = (categoryCounts[r.category] || 0) + 1;
  });

  const usedCategories = CATEGORIES.filter((c) => categoryCounts[c]);

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">🍳</div>
        <h1>Recipe Manager</h1>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section-title">Menu</div>

        <button
          className={`sidebar-link ${currentPath === '/' ? 'active' : ''}`}
          onClick={() => onNavigate('/')}
        >
          <span className="sidebar-link-icon">📖</span>
          All Recipes
          <span className="sidebar-link-count">{recipes.length}</span>
        </button>

        <button
          className={`sidebar-link ${currentPath === '/favorites' ? 'active' : ''}`}
          onClick={() => onNavigate('/favorites')}
        >
          <span className="sidebar-link-icon">❤️</span>
          Favorites
          {favCount > 0 && (
            <span className="sidebar-link-count">{favCount}</span>
          )}
        </button>

        {usedCategories.length > 0 && (
          <>
            <div className="sidebar-section-title">Categories</div>
            {usedCategories.map((cat) => (
              <button
                key={cat}
                className="sidebar-link"
                onClick={() => onNavigate(`/?category=${encodeURIComponent(cat)}`)}
              >
                <span className="sidebar-link-icon">
                  {CATEGORY_EMOJIS[cat] || '📁'}
                </span>
                {cat}
                <span className="sidebar-link-count">{categoryCounts[cat]}</span>
              </button>
            ))}
          </>
        )}
      </nav>

      <ThemeToggle theme={theme} onToggle={onToggleTheme} />

      <button
        className="sidebar-add-btn"
        onClick={() => onNavigate('/add')}
      >
        <span style={{ fontSize: 18 }}>+</span>
        Add New Recipe
      </button>
    </aside>
  );
}
