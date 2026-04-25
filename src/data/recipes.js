// Dynamically import all recipes
const recipeModules = import.meta.glob("./recipes/*.json", { eager: true });

const normalizeRecipe = (recipe) => ({
  id: recipe.id,
  name: recipe.navn,
  category: recipe.type,
  colorCode: recipe.farvekode,
  source: recipe.kilde,
  ingredients: recipe.ingredienser,
  instructions: recipe.fremgangsmaade,
});

// Collect and categorize all recipes
const allRecipes = Object.values(recipeModules).map((mod) =>
  normalizeRecipe(mod.default || mod),
);

export const recipes = allRecipes.reduce((acc, recipe) => {
  if (!acc[recipe.category]) acc[recipe.category] = [];
  acc[recipe.category].push(recipe);
  return acc;
}, {});

// ...existing code...

export const getRecipesByCategory = (category) => recipes[category] || [];

export const getRecipeById = (recipeId) =>
  Object.values(recipes)
    .flat()
    .find((recipe) => recipe.id === recipeId);
