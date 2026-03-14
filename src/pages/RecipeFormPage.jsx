import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { CATEGORIES } from '../data/sampleRecipes';

const EMOJI_OPTIONS = [
  '🍕', '🍔', '🌮', '🥗', '🍝', '🍜', '🍣', '🍱',
  '🥘', '🍲', '🥞', '🧇', '🍰', '🎂', '🍩', '🍪',
  '☕', '🍵', '🥤', '🍹', '🥙', '🌯', '🥪', '🍛',
  '🦐', '🐟', '🥩', '🍗', '🥧', '🧁', '🍿', '🥨',
];

export default function RecipeFormPage({ recipes, onSave, onCancel }) {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const existingRecipe = isEditing
    ? recipes?.find((r) => r.id === id)
    : null;

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Dinner',
    cookTime: 30,
    servings: 4,
    emoji: '🍽️',
    ingredients: [''],
    steps: [''],
  });

  useEffect(() => {
    if (existingRecipe) {
      setForm({
        title: existingRecipe.title || '',
        description: existingRecipe.description || '',
        category: existingRecipe.category || 'Dinner',
        cookTime: existingRecipe.cookTime || 30,
        servings: existingRecipe.servings || 4,
        emoji: existingRecipe.emoji || '🍽️',
        ingredients: existingRecipe.ingredients?.length
          ? [...existingRecipe.ingredients]
          : [''],
        steps: existingRecipe.steps?.length
          ? [...existingRecipe.steps]
          : [''],
      });
    }
  }, [existingRecipe]);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleListChange(field, index, value) {
    setForm((prev) => {
      const list = [...prev[field]];
      list[index] = value;
      return { ...prev, [field]: list };
    });
  }

  function handleListAdd(field) {
    setForm((prev) => ({
      ...prev,
      [field]: [...prev[field], ''],
    }));
  }

  function handleListRemove(field, index) {
    setForm((prev) => {
      const list = prev[field].filter((_, i) => i !== index);
      return { ...prev, [field]: list.length ? list : [''] };
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const recipe = {
      id: existingRecipe?.id || uuidv4(),
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      cookTime: parseInt(form.cookTime, 10) || 0,
      servings: parseInt(form.servings, 10) || 1,
      emoji: form.emoji,
      ingredients: form.ingredients.filter((i) => i.trim()),
      steps: form.steps.filter((s) => s.trim()),
      favorite: existingRecipe?.favorite || false,
      createdAt: existingRecipe?.createdAt || new Date().toISOString(),
    };

    onSave(recipe);
  }

  const isValid = form.title.trim().length > 0;

  return (
    <div className="recipe-form animate-in">
      <div className="page-header">
        <h2>{isEditing ? '✏️ Edit Recipe' : '✨ Add New Recipe'}</h2>
        <p>
          {isEditing
            ? 'Update the details of your recipe'
            : 'Fill in the details to create a new recipe'}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Recipe Title *</label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g., Grandma's Chocolate Cake"
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            autoFocus
          />
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            className="form-textarea"
            placeholder="A brief description of the recipe..."
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={3}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              value={form.category}
              onChange={(e) => handleChange('category', e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Icon</label>
            <div className="form-emoji-picker">
              {EMOJI_OPTIONS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  className={`form-emoji-btn ${form.emoji === emoji ? 'active' : ''}`}
                  onClick={() => handleChange('emoji', emoji)}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Cook Time (minutes)</label>
            <input
              type="number"
              className="form-input"
              min="0"
              value={form.cookTime}
              onChange={(e) => handleChange('cookTime', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Servings</label>
            <input
              type="number"
              className="form-input"
              min="1"
              value={form.servings}
              onChange={(e) => handleChange('servings', e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Ingredients</label>
          <div className="form-list-items">
            {form.ingredients.map((ing, i) => (
              <div key={i} className="form-list-item">
                <input
                  type="text"
                  className="form-input"
                  placeholder={`Ingredient ${i + 1}`}
                  value={ing}
                  onChange={(e) =>
                    handleListChange('ingredients', i, e.target.value)
                  }
                />
                <button
                  type="button"
                  className="form-list-remove"
                  onClick={() => handleListRemove('ingredients', i)}
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              className="form-list-add"
              onClick={() => handleListAdd('ingredients')}
            >
              + Add Ingredient
            </button>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Instructions</label>
          <div className="form-list-items">
            {form.steps.map((step, i) => (
              <div key={i} className="form-list-item">
                <span
                  style={{
                    color: 'var(--text-muted)',
                    fontWeight: 600,
                    fontSize: 13,
                    minWidth: 24,
                  }}
                >
                  {i + 1}.
                </span>
                <input
                  type="text"
                  className="form-input"
                  placeholder={`Step ${i + 1}`}
                  value={step}
                  onChange={(e) =>
                    handleListChange('steps', i, e.target.value)
                  }
                />
                <button
                  type="button"
                  className="form-list-remove"
                  onClick={() => handleListRemove('steps', i)}
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              className="form-list-add"
              onClick={() => handleListAdd('steps')}
            >
              + Add Step
            </button>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={!isValid}>
            {isEditing ? '💾 Save Changes' : '✨ Create Recipe'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
