import { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { recipes, getRecipesByCategory } from "../data/recipes";
import { getTemplate } from "../data/templates";
import "../styles/BygDinKage.css";

export default function BygDinKage() {
  const [searchParams] = useSearchParams();
  const templateId = searchParams.get("template") || "3-lag";

  const [selectedLayers, setSelectedLayers] = useState([
    { id: `layer-0`, recipeId: "brownie", portions: 8 },
  ]);
  const [portions, setPortions] = useState(8);

  const template = getTemplate(templateId);
  const allRecipes = Object.values(recipes).flat();

  const selectedRecipes = useMemo(() => {
    return selectedLayers
      .map((layer) => allRecipes.find((r) => r.id === layer.recipeId))
      .filter(Boolean);
  }, [selectedLayers, allRecipes]);

  const addLayer = (recipeId) => {
    setSelectedLayers((prev) => [
      ...prev,
      { id: `layer-${Date.now()}`, recipeId, portions },
    ]);
  };

  const removeLayer = (layerId) => {
    setSelectedLayers((prev) => prev.filter((l) => l.id !== layerId));
  };

  const updateLayerRecipe = (layerId, recipeId) => {
    setSelectedLayers((prev) =>
      prev.map((l) => (l.id === layerId ? { ...l, recipeId } : l)),
    );
  };

  return (
    <div className="byg-din-kage-page">
      <div className="builder-grid">
        {/* Left: Ingredients List */}
        <aside className="ingredients-sidebar">
          <h2>Elementer</h2>

          <div className="ingredients-category">
            <h3>🍧 Mouser</h3>
            <div className="ingredients-list">
              {getRecipesByCategory("mousse").map((r) => (
                <button
                  key={r.id}
                  className="ingredient-btn"
                  onClick={() => addLayer(r.id)}
                >
                  + {r.name}
                </button>
              ))}
            </div>
          </div>

          <div className="ingredients-category">
            <h3>🎂 Kager</h3>
            <div className="ingredients-list">
              {getRecipesByCategory("base").map((r) => (
                <button
                  key={r.id}
                  className="ingredient-btn"
                  onClick={() => addLayer(r.id)}
                >
                  + {r.name}
                </button>
              ))}
            </div>
          </div>

          <div className="ingredients-category">
            <h3>💧 Fyld</h3>
            <div className="ingredients-list">
              {getRecipesByCategory("filling").map((r) => (
                <button
                  key={r.id}
                  className="ingredient-btn"
                  onClick={() => addLayer(r.id)}
                >
                  + {r.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Center: Cake Visualization */}
        <section className="cake-builder">
          <h2>Min opskrift</h2>

          <div className="cake-visual">
            <div className="cake-layers">
              {selectedLayers.map((layer, idx) => {
                const recipe = allRecipes.find((r) => r.id === layer.recipeId);
                return (
                  <div key={layer.id} className="cake-layer">
                    <div className="layer-info">
                      <select
                        value={layer.recipeId}
                        onChange={(e) =>
                          updateLayerRecipe(layer.id, e.target.value)
                        }
                        className="layer-select"
                      >
                        {allRecipes.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name}
                          </option>
                        ))}
                      </select>
                      <button
                        onClick={() => removeLayer(layer.id)}
                        className="remove-layer-btn"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="portions-control">
              <label>Portioner:</label>
              <input
                type="number"
                min="1"
                max="20"
                value={portions}
                onChange={(e) => setPortions(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="template-selector">
            <label>Skabelon:</label>
            <select defaultValue={templateId} disabled>
              <option value={templateId}>{template?.name}</option>
            </select>
          </div>

          <div className="builder-actions">
            <button className="btn-secondary">Gem</button>
            <button className="btn-secondary">Fuldskærm</button>
          </div>
        </section>

        {/* Right: Recipe Panel */}
        <aside className="recipe-panel">
          <h2>Ingredienser</h2>

          {selectedRecipes.length > 0 ? (
            <div className="tabs">
              <div className="tab-content">
                {selectedRecipes.map((recipe) => (
                  <div key={recipe.id} className="recipe-section">
                    <h4>{recipe.name}</h4>
                    <ul className="ingredients-table">
                      {recipe.ingredients.map((ing, idx) => (
                        <li key={idx}>
                          <span>{ing.item}</span>
                          <span className="amount">{ing.amount}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="empty-state">
              Tilføj elementer for at se ingredienser
            </p>
          )}

          <div className="recipe-actions">
            <Link
              to={selectedRecipes.length > 0 ? "/opskrift" : "#"}
              className="btn-primary"
            >
              Gem opskrift
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
