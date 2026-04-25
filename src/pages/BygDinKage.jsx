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

  const template = getTemplate(templateId);
  const allRecipes = Object.values(recipes).flat();

  const selectedRecipes = useMemo(() => {
    return selectedLayers
      .map((layer) => allRecipes.find((r) => r.id === layer.recipeId))
      .filter(Boolean);
  }, [selectedLayers, allRecipes]);

  return (
    <div className="byg-din-kage-page">
      <div className="builder-grid">
        {/* Left: Ingredients List */}
        <aside className="recipes-sidebar">
          <h2>Opskrifter</h2>
          <button
            className="add-recipe-btn"
            title="Tilføj ny opskrift"
            style={{ marginBottom: "0.7rem" }}
          >
            + Tilføj ny opskrift
          </button>

          <div className="recipes-category">
            <h3 style={{ marginTop: "1rem" }}>Mouser</h3>
            <div className="recipes-table">
              {getRecipesByCategory("mousse").map((r) => (
                <div
                  key={r.id}
                  className="recipe-item"
                  style={{ cursor: "pointer" }}
                >
                  <span
                    className="recipe-swatch"
                    style={{ backgroundColor: r.colorCode || "transparent" }}
                  />
                  <span className="recipe-name">{r.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="recipes-category">
            <h3 style={{ marginTop: "1rem" }}>Kager</h3>
            <div className="recipes-table">
              {getRecipesByCategory("base").map((r) => (
                <div
                  key={r.id}
                  className="recipe-item"
                  style={{ cursor: "pointer" }}
                >
                  <span
                    className="recipe-swatch"
                    style={{ backgroundColor: r.colorCode || "transparent" }}
                  />
                  <span className="recipe-name">{r.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="recipes-category">
            <h3 style={{ marginTop: "1rem" }}>Fyld</h3>
            <div className="recipes-table">
              {getRecipesByCategory("filling").map((r) => (
                <div
                  key={r.id}
                  className="recipe-item"
                  style={{ cursor: "pointer" }}
                >
                  <span
                    className="recipe-swatch"
                    style={{ backgroundColor: r.colorCode || "transparent" }}
                  />
                  <span className="recipe-name">{r.name}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Center: Cake Visualization */}
        <section
          className="cake-builder"
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 0,
            margin: 0,
          }}
        >
          {template?.svgUrl && (
            <div
              className="template-svg-container"
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "1.5vw",
              }}
            >
              <img
                src={template.svgUrl}
                alt={template.name + " visualisering"}
                className="template-svg"
                style={{
                  width: "85%",
                  height: "85%",
                  objectFit: "contain",
                  display: "block",
                  padding: "0.5vw",
                  boxSizing: "border-box",
                }}
              />
            </div>
          )}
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
