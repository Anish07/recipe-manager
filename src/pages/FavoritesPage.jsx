import React from 'react';
import RecipeCard from '../components/RecipeCard';

export default function FavoritesPage({ recipes, onToggleFavorite, onNavigate }) {
  return (
    <div className="animate-in">
      <div className="page-header">
        <h2>❤️ Favorites</h2>
        <p>
          {recipes.length} favorite recipe{recipes.length !== 1 ? 's' : ''}
        </p>
      </div>

      {recipes.length > 0 ? (
        <div className="recipe-grid">
          {recipes.map((recipe) => (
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
          <div className="empty-state-icon">💔</div>
          <h3>No favorites yet</h3>
          <p>Click the heart icon on any recipe to add it to your favorites.</p>
          <button
            className="btn btn-primary"
            onClick={() => onNavigate('/')}
          >
            Browse Recipes
          </button>
        </div>
      )}
    </div>
  );
}
