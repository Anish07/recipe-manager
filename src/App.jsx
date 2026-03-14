import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import HomePage from './pages/HomePage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import RecipeFormPage from './pages/RecipeFormPage';
import FavoritesPage from './pages/FavoritesPage';
import Toast from './components/Toast';
import { getRecipes, saveRecipe, deleteRecipe, toggleFavorite } from './data/store';

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  useEffect(() => {
    loadRecipes();
  }, []);

  async function loadRecipes() {
    const data = await getRecipes();
    setRecipes(data);
    setLoading(false);
  }

  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  }

  const handleSaveRecipe = useCallback(async (recipe) => {
    const updated = await saveRecipe(recipe);
    setRecipes(updated);
    showToast(recipe.id ? '✨ Recipe updated!' : '🎉 Recipe added!');
    navigate('/');
  }, [navigate]);

  const handleDeleteRecipe = useCallback(async (id) => {
    const updated = await deleteRecipe(id);
    setRecipes(updated);
    showToast('🗑️ Recipe deleted');
    navigate('/');
  }, [navigate]);

  const handleToggleFavorite = useCallback(async (id) => {
    const updated = await toggleFavorite(id);
    setRecipes(updated);
  }, []);

  const favCount = recipes.filter((r) => r.favorite).length;

  if (loading) {
    return (
      <div className="app-layout">
        <div className="flex-center" style={{ flex: 1, fontSize: 40 }}>
          🍳
        </div>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <div className="titlebar-drag" />
      <Sidebar
        recipes={recipes}
        favCount={favCount}
        currentPath={location.pathname}
        onNavigate={(path) => navigate(path)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <div className="main-content">
        <div className="page-container">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  recipes={recipes}
                  onToggleFavorite={handleToggleFavorite}
                  onNavigate={(path) => navigate(path)}
                />
              }
            />
            <Route
              path="/favorites"
              element={
                <FavoritesPage
                  recipes={recipes.filter((r) => r.favorite)}
                  onToggleFavorite={handleToggleFavorite}
                  onNavigate={(path) => navigate(path)}
                />
              }
            />
            <Route
              path="/recipe/:id"
              element={
                <RecipeDetailPage
                  recipes={recipes}
                  onDelete={handleDeleteRecipe}
                  onToggleFavorite={handleToggleFavorite}
                  onNavigate={(path) => navigate(path)}
                />
              }
            />
            <Route
              path="/add"
              element={
                <RecipeFormPage
                  onSave={handleSaveRecipe}
                  onCancel={() => navigate('/')}
                />
              }
            />
            <Route
              path="/edit/:id"
              element={
                <RecipeFormPage
                  recipes={recipes}
                  onSave={handleSaveRecipe}
                  onCancel={() => navigate(-1)}
                />
              }
            />
          </Routes>
        </div>
      </div>
      {toast && <Toast message={toast} />}
    </div>
  );
}
