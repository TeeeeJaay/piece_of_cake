import { useState, useMemo, useEffect, useRef } from "react";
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
    // Special logic: treat fill-# as 'filling' for interactivity
    const isFilling = pathId.startsWith("fill-");
    if (
      selectedRecipe &&
      highlightedType &&
      (pathId.includes(highlightedType) ||
        (isFilling && highlightedType === "filling"))
    ) {
      setColoredSections((prev) => ({
        ...prev,
        [pathId]: selectedRecipe.colorCode,
      }));
    }
  };

  // Helper: get fill color for a path
  const getPathFill = (pathId, defaultFill) => {
    // Special logic: treat fill-# as 'filling' for coloring
    if (pathId.startsWith("fill-") && coloredSections[pathId]) {
      return coloredSections[pathId];
    }
    return coloredSections[pathId] || defaultFill || "white";
  };

  // Helper: get highlight style for a path
  const getHighlightStyle = (pathId) => {
    // Special logic: treat fill-# as 'filling' for highlight
    if (
      highlightedType &&
      (pathId.includes(highlightedType) ||
        (pathId.startsWith("fill-") && highlightedType === "filling"))
    ) {
      return { filter: "drop-shadow(0 0 6px #ffb347)", cursor: "pointer" };
    }
    return {};
  };

  // Helper: get strokeDasharray for a path
  const getStrokeDasharray = (pathId) => {
    return coloredSections[pathId] ? undefined : "25,15";
  };

  // Compute recipes actually used in the cake (i.e., colored in the SVG)
  const usedRecipeIds = Object.entries(coloredSections)
    .map(([_, color]) => {
      // Find the recipe with this colorCode
      const found = allRecipes.find((r) => r.colorCode === color);
      return found ? found.id : null;
    })
    .filter(Boolean);
  const usedRecipes = usedRecipeIds
    .map((id) => allRecipes.find((r) => r.id === id))
    .filter(Boolean);

  return (
    <div className="byg-din-kage-page">
      <div
        className="builder-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr 1.5fr",
          gap: "2rem",
        }}
      >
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
          {/* Dynamically render the selected template's SVG with interactivity */}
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
            {template && template.svgUrl ? (
              <SVGInteractive
                svgUrl={template.svgUrl}
                getPathFill={getPathFill}
                getHighlightStyle={getHighlightStyle}
                getStrokeDasharray={getStrokeDasharray}
                handleSvgSectionClick={handleSvgSectionClick}
              />
            ) : (
              <div>Ingen skabelon valgt eller SVG mangler.</div>
            )}
          </div>
        </section>

        {/* Right: Recipe Details Panel */}
        <aside
          className="recipe-details-panel"
          style={{
            background: "#fffbe9",
            borderRadius: 12,
            padding: "1.5rem",
            boxShadow: "0 2px 8px #eee",
            minWidth: 280,
            maxHeight: "80vh",
            overflowY: "auto",
          }}
        >
          <h2 style={{ fontSize: "1.3rem", marginBottom: "1.2rem" }}>
            Detaljer for valgte lag
          </h2>
          {usedRecipes.length === 0 ? (
            <div style={{ color: "#888" }}>Ingen lag valgt.</div>
          ) : (
            usedRecipes.map((recipe) => (
              <div
                key={recipe.id}
                style={{
                  marginBottom: "2.2rem",
                  borderBottom: "1px solid #f3e6c0",
                  paddingBottom: "1.2rem",
                }}
              >
                <h3 style={{ margin: 0, fontSize: "1.1rem", color: "#b48a2f" }}>
                  {recipe.navn || recipe.name}
                </h3>
                {recipe.ingredients && (
                  <div style={{ margin: "0.7rem 0" }}>
                    <strong>Ingredienser:</strong>
                    <ul style={{ margin: "0.3rem 0 0 1.2rem", padding: 0 }}>
                      {recipe.ingredients.map((ing, idx) => (
                        <li key={idx} style={{ fontSize: "0.97rem" }}>
                          {ing.item}{" "}
                          <span style={{ color: "#b48a2f" }}>{ing.amount}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {recipe.instructions && (
                  <div style={{ margin: "0.7rem 0" }}>
                    <strong>Fremgangsmåde:</strong>
                    <ol style={{ margin: "0.3rem 0 0 1.2rem", padding: 0 }}>
                      {recipe.instructions.map((step, idx) => (
                        <li
                          key={idx}
                          style={{ fontSize: "0.97rem", marginBottom: 2 }}
                        >
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            ))
          )}
        </aside>
      </div>
    </div>
  );
}

// Helper component to render SVG with interactivity
function SVGInteractive({
  svgUrl,
  getPathFill,
  getHighlightStyle,
  getStrokeDasharray,
  handleSvgSectionClick,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.innerHTML = "";
    fetch(svgUrl)
      .then((res) => res.text())
      .then((svgText) => {
        container.innerHTML = svgText;
        const ids = [
          "cake-1",
          "cake-2",
          "mousse-1",
          "mousse-2",
          "fill-1",
          "fill-2",
        ];
        ids.forEach((id) => {
          const el = container.querySelector(`#${id}`);
          if (el) {
            if (el.tagName === "g") {
              el.querySelectorAll("path").forEach((p) => {
                p.setAttribute("fill", getPathFill(id, p.getAttribute("fill")));
                p.setAttribute(
                  "stroke-dasharray",
                  getStrokeDasharray(id) || "",
                );
              });
            } else {
              el.setAttribute("fill", getPathFill(id, el.getAttribute("fill")));
              el.setAttribute("stroke-dasharray", getStrokeDasharray(id) || "");
            }
            const style = getHighlightStyle(id);
            Object.entries(style).forEach(([k, v]) => {
              el.style[k] = v;
            });
            el.onclick = () => handleSvgSectionClick(id);
            el.style.cursor = "pointer";
          }
        });
      });
    return () => {
      if (container) container.innerHTML = "";
    };
  }, [
    svgUrl,
    getPathFill,
    getHighlightStyle,
    getStrokeDasharray,
    handleSvgSectionClick,
  ]);

  return <div ref={containerRef} style={{ width: "85%", height: "85%" }} />;
}
