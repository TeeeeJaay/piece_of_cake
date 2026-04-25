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

  // State for interactive SVG coloring
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [highlightedType, setHighlightedType] = useState(null); // e.g. 'cake'
  const [coloredSections, setColoredSections] = useState({}); // { pathId: color }

  // Handler for clicking a recipe in the sidebar
  const handleRecipeClick = (recipe, type) => {
    setSelectedRecipe(recipe);
    setHighlightedType(type);
  };

  // Handler for clicking a highlighted SVG path
  const handleSvgSectionClick = (pathId) => {
    if (selectedRecipe && highlightedType && pathId.includes(highlightedType)) {
      setColoredSections((prev) => ({
        ...prev,
        [pathId]: selectedRecipe.colorCode,
      }));
    }
  };

  // Helper: get fill color for a path
  const getPathFill = (pathId, defaultFill) => {
    return coloredSections[pathId] || defaultFill || "white";
  };

  // Helper: get highlight style for a path
  const getHighlightStyle = (pathId) => {
    if (highlightedType && pathId.includes(highlightedType)) {
      return { filter: "drop-shadow(0 0 6px #ffb347)", cursor: "pointer" };
    }
    return {};
  };

  // Helper: get strokeDasharray for a path
  const getStrokeDasharray = (pathId) => {
    return coloredSections[pathId] ? undefined : "25,15";
  };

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
                  style={{
                    cursor: "pointer",
                    background:
                      selectedRecipe && selectedRecipe.id === r.id
                        ? "#ffe9c6"
                        : undefined,
                    boxShadow:
                      selectedRecipe && selectedRecipe.id === r.id
                        ? "0 0 0 2px #ffb347"
                        : undefined,
                  }}
                  onClick={() => handleRecipeClick(r, "mousse")}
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
                  style={{
                    cursor: "pointer",
                    background:
                      selectedRecipe && selectedRecipe.id === r.id
                        ? "#ffe9c6"
                        : undefined,
                    boxShadow:
                      selectedRecipe && selectedRecipe.id === r.id
                        ? "0 0 0 2px #ffb347"
                        : undefined,
                  }}
                  onClick={() => handleRecipeClick(r, "cake")}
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
                  style={{
                    cursor: "pointer",
                    background:
                      selectedRecipe && selectedRecipe.id === r.id
                        ? "#ffe9c6"
                        : undefined,
                    boxShadow:
                      selectedRecipe && selectedRecipe.id === r.id
                        ? "0 0 0 2px #ffb347"
                        : undefined,
                  }}
                  onClick={() => handleRecipeClick(r, "filling")}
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
          {/* Inline SVG for interactivity (template_1.svg as example) */}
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
            <svg
              width="85%"
              height="85%"
              viewBox="0 0 403 347"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                display: "block",
                padding: "0.5vw",
                boxSizing: "border-box",
              }}
            >
              <path
                id="cake-1"
                fill={getPathFill("cake-1", "white")}
                stroke="black"
                strokeWidth="2.5"
                strokeDasharray={getStrokeDasharray("cake-1")}
                d="M401.25 224.216C401.25 235.97 311.706 245.499 201.25 245.499C90.7929 245.499 1.25007 235.97 1.25007 224.216L1.25003 274.121L1.25 324.027C1.25 335.781 90.7928 345.31 201.25 345.31C311.706 345.31 401.25 335.781 401.25 324.027L401.25 224.216Z"
                onClick={() => handleSvgSectionClick("cake-1")}
                style={getHighlightStyle("cake-1")}
              />
              <path
                id="mousse-1"
                fill={getPathFill("mousse-1", "white")}
                stroke="black"
                strokeWidth="2.5"
                strokeDasharray={getStrokeDasharray("mousse-1")}
                d="M401.25 124.216C401.25 135.97 311.706 145.499 201.25 145.499C90.7929 145.499 1.25007 135.97 1.25007 124.216L1.25003 174.121L1.25 224.027C1.25 235.781 90.7928 245.31 201.25 245.31C311.706 245.31 401.25 235.781 401.25 224.027L401.25 124.216Z"
                onClick={() => handleSvgSectionClick("mousse-1")}
                style={getHighlightStyle("mousse-1")}
              />
              <g
                id="mousse-2"
                style={getHighlightStyle("mousse-2")}
                onClick={() => handleSvgSectionClick("mousse-2")}
              >
                <path
                  d="M401.25 22.4988C401.25 34.2533 311.706 43.7821 201.25 43.7821C90.7928 43.7821 1.25 34.2533 1.25 22.4988V122.31C1.25 134.064 90.7928 143.593 201.25 143.593C311.706 143.593 401.25 134.064 401.25 122.31V22.4988Z"
                  fill={getPathFill("mousse-2", "white")}
                  stroke="black"
                  strokeWidth="2.5"
                  strokeDasharray={getStrokeDasharray("mousse-2")}
                />
                <path
                  d="M201.25 43.7821C311.706 43.7821 401.25 34.2533 401.25 22.4988C401.25 10.7444 311.706 1.21558 201.25 1.21558C90.7928 1.21558 1.25 10.7444 1.25 22.4988C1.25 34.2533 90.7928 43.7821 201.25 43.7821Z"
                  fill={getPathFill("mousse-2", "white")}
                  stroke="black"
                  strokeWidth="2.5"
                  strokeDasharray={getStrokeDasharray("mousse-2")}
                />
              </g>
            </svg>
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
