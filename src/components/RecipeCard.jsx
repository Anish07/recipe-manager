import React from 'react';
import { CATEGORY_COLORS } from '../data/sampleRecipes';

const BANNER_GRADIENTS = {
  Breakfast: 'linear-gradient(135deg, #fbbf24, #f59e0b, #d97706)',
  Lunch: 'linear-gradient(135deg, #34d399, #10b981, #059669)',
  Dinner: 'linear-gradient(135deg, #818cf8, #6366f1, #4f46e5)',
  Dessert: 'linear-gradient(135deg, #f472b6, #ec4899, #db2777)',
  Snack: 'linear-gradient(135deg, #fb923c, #f97316, #ea580c)',
  Appetizer: 'linear-gradient(135deg, #2dd4bf, #14b8a6, #0d9488)',
  Beverage: 'linear-gradient(135deg, #a78bfa, #8b5cf6, #7c3aed)',
  Salad: 'linear-gradient(135deg, #4ade80, #22c55e, #16a34a)',
  Soup: 'linear-gradient(135deg, #f87171, #ef4444, #dc2626)',
};

export default function RecipeCard({ recipe, onToggleFavorite, onClick }) {
  const catColor = CATEGORY_COLORS[recipe.category] || '#6366f1';
  const gradient = BANNER_GRADIENTS[recipe.category] || BANNER_GRADIENTS.Dinner;

  return (
    <div className="recipe-card" onClick={onClick}>
      <button
        className={`recipe-card-fav ${recipe.favorite ? 'is-fav' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(recipe.id);
        }}
        title={recipe.favorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        {recipe.favorite ? '♥' : '♡'}
      </button>

      <div
        className="recipe-card-banner"
        style={{ background: gradient }}
      >
        <span style={{ position: 'relative', zIndex: 1, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' }}>
          {recipe.emoji || '🍽️'}
        </span>
      </div>

      <div className="recipe-card-body">
        <span
          className="recipe-card-category"
          style={{
            background: `${catColor}20`,
            color: catColor,
          }}
        >
          {recipe.category}
        </span>
        <h3 className="recipe-card-title">{recipe.title}</h3>
        <p className="recipe-card-desc">{recipe.description}</p>

        <div className="recipe-card-meta">
          <div className="recipe-card-meta-item">
            <span>⏱️</span>
            <span>{recipe.cookTime} min</span>
          </div>
          <div className="recipe-card-meta-item">
            <span>🍽️</span>
            <span>{recipe.servings} servings</span>
          </div>
          <div className="recipe-card-meta-item">
            <span>📝</span>
            <span>{recipe.ingredients?.length || 0} ingredients</span>
          </div>
        </div>
      </div>
    </div>
  );
}
