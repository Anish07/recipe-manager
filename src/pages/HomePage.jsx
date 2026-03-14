import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import { CATEGORIES } from '../data/sampleRecipes';

export default function HomePage({ recipes, onToggleFavorite, onNavigate }) {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get('category') || ''
  );

  const filtered = useMemo(() => {
    let result = recipes;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q) ||
          r.ingredients?.some((i) => i.toLowerCase().includes(q))
      );
    }

    if (activeCategory) {
      result = result.filter((r) => r.category === activeCategory);
    }

    return result;
  }, [recipes, search, activeCategory]);

  return (
    <div className="animate-in">
      <div className="page-header">
        <h2>All Recipes</h2>
        <p>
          {recipes.length} recipe{recipes.length !== 1 ? 's' : ''} in your
          collection
        </p>
      </div>

      <div className="search-bar-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-bar"
          placeholder="Search recipes by name, ingredient, or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="category-filters">
        <button
          className={`category-chip ${!activeCategory ? 'active' : ''}`}
          onClick={() => setActiveCategory('')}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`category-chip ${activeCategory === cat ? 'active' : ''}`}
            onClick={() =>
              setActiveCategory(activeCategory === cat ? '' : cat)
            }
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="recipe-grid">
          {filtered.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onToggleFavorite={onToggleFavorite}
              onClick={() => onNavigate(`/recipe/${recipe.id}`)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3>No recipes found</h3>
          <p>
            {search || activeCategory
              ? 'Try adjusting your search or filters.'
              : 'Start by adding your first recipe!'}
          </p>
          {!search && !activeCategory && (
            <button
              className="btn btn-primary"
              onClick={() => onNavigate('/add')}
            >
              + Add Recipe
            </button>
          )}
        </div>
      )}
    </div>
  );
}
