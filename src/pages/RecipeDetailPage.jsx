import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog';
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

export default function RecipeDetailPage({
  recipes,
  onDelete,
  onToggleFavorite,
  onNavigate,
}) {
  const { id } = useParams();
  const [showConfirm, setShowConfirm] = useState(false);
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    return (
      <div className="empty-state animate-in">
        <div className="empty-state-icon">🤔</div>
        <h3>Recipe not found</h3>
        <p>The recipe you're looking for doesn't exist.</p>
        <button className="btn btn-primary" onClick={() => onNavigate('/')}>
          Go Home
        </button>
      </div>
    );
  }

  const catColor = CATEGORY_COLORS[recipe.category] || '#6366f1';
  const gradient =
    BANNER_GRADIENTS[recipe.category] || BANNER_GRADIENTS.Dinner;

  return (
    <div className="recipe-detail animate-in">
      <button className="recipe-detail-back" onClick={() => onNavigate('/')}>
        ← Back to recipes
      </button>

      <div
        className="recipe-detail-hero"
        style={{ background: gradient }}
      >
        <span
          style={{
            position: 'relative',
            zIndex: 1,
            filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.4))',
          }}
        >
          {recipe.emoji || '🍽️'}
        </span>
      </div>

      <div className="recipe-detail-header">
        <div style={{ flex: 1 }}>
          <span
            className="recipe-card-category"
            style={{
              background: `${catColor}20`,
              color: catColor,
              marginBottom: 12,
            }}
          >
            {recipe.category}
          </span>
          <h1 className="recipe-detail-title">{recipe.title}</h1>
        </div>
        <div className="recipe-detail-actions">
          <button
            className="btn-icon"
            onClick={() => onToggleFavorite(recipe.id)}
            title={recipe.favorite ? 'Remove from favorites' : 'Add to favorites'}
            style={
              recipe.favorite ? { color: 'var(--favorite)', borderColor: 'var(--favorite)' } : {}
            }
          >
            {recipe.favorite ? '♥' : '♡'}
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => onNavigate(`/edit/${recipe.id}`)}
          >
            ✏️ Edit
          </button>
          <button
            className="btn btn-danger"
            onClick={() => setShowConfirm(true)}
          >
            🗑️ Delete
          </button>
        </div>
      </div>

      <p className="recipe-detail-desc">{recipe.description}</p>

      <div className="recipe-detail-meta">
        <div className="recipe-detail-meta-item">
          <span className="recipe-detail-meta-icon">⏱️</span>
          <div>
            <div className="recipe-detail-meta-label">Cook Time</div>
            <div className="recipe-detail-meta-value">
              {recipe.cookTime} min
            </div>
          </div>
        </div>
        <div className="recipe-detail-meta-item">
          <span className="recipe-detail-meta-icon">🍽️</span>
          <div>
            <div className="recipe-detail-meta-label">Servings</div>
            <div className="recipe-detail-meta-value">
              {recipe.servings}
            </div>
          </div>
        </div>
        <div className="recipe-detail-meta-item">
          <span className="recipe-detail-meta-icon">📝</span>
          <div>
            <div className="recipe-detail-meta-label">Ingredients</div>
            <div className="recipe-detail-meta-value">
              {recipe.ingredients?.length || 0}
            </div>
          </div>
        </div>
      </div>

      <div className="recipe-detail-section">
        <h3>📋 Ingredients</h3>
        <ul className="ingredient-list">
          {recipe.ingredients?.map((ing, i) => (
            <li key={i} className="ingredient-item">
              <span className="ingredient-bullet" />
              {ing}
            </li>
          ))}
        </ul>
      </div>

      <div className="recipe-detail-section">
        <h3>👨‍🍳 Instructions</h3>
        <ol className="steps-list">
          {recipe.steps?.map((step, i) => (
            <li key={i} className="step-item">
              <span className="step-number">{i + 1}</span>
              <span className="step-text">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {showConfirm && (
        <ConfirmDialog
          title="Delete Recipe"
          message={`Are you sure you want to delete "${recipe.title}"? This action cannot be undone.`}
          onConfirm={() => onDelete(recipe.id)}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </div>
  );
}
