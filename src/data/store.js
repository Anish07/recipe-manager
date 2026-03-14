import { sampleRecipes } from './sampleRecipes';

const isElectron = typeof window !== 'undefined' && window.electronAPI;

let recipesCache = null;

export async function getRecipes() {
  if (recipesCache) return recipesCache;

  if (isElectron) {
    const stored = await window.electronAPI.getRecipes();
    if (stored) {
      recipesCache = stored;
      return stored;
    }
  } else {
    const stored = localStorage.getItem('recipes');
    if (stored) {
      recipesCache = JSON.parse(stored);
      return recipesCache;
    }
  }

  // First launch — seed with sample recipes
  recipesCache = [...sampleRecipes];
  await persistRecipes(recipesCache);
  return recipesCache;
}

async function persistRecipes(recipes) {
  if (isElectron) {
    await window.electronAPI.saveRecipes(recipes);
  } else {
    localStorage.setItem('recipes', JSON.stringify(recipes));
  }
}

export async function saveRecipe(recipe) {
  const recipes = await getRecipes();
  const idx = recipes.findIndex((r) => r.id === recipe.id);
  if (idx >= 0) {
    recipes[idx] = { ...recipes[idx], ...recipe };
  } else {
    recipes.unshift(recipe);
  }
  recipesCache = [...recipes];
  await persistRecipes(recipesCache);
  return recipesCache;
}

export async function deleteRecipe(id) {
  let recipes = await getRecipes();
  recipes = recipes.filter((r) => r.id !== id);
  recipesCache = [...recipes];
  await persistRecipes(recipesCache);
  return recipesCache;
}

export async function toggleFavorite(id) {
  const recipes = await getRecipes();
  const recipe = recipes.find((r) => r.id === id);
  if (recipe) {
    recipe.favorite = !recipe.favorite;
    recipesCache = [...recipes];
    await persistRecipes(recipesCache);
  }
  return recipesCache;
}
