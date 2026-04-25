import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getRecipesByCategory } from "../data/recipes";
import { cakeTemplates } from "../data/templates";
import { savedCakes } from "../data/savedCakes";
import AddRecipeModal from "../components/AddRecipeModal";
import "../styles/Landing.css";

export default function Landing() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const openAdd = () => {
    setSelectedRecipe(null);
    setIsModalOpen(true);
  };

  const openEdit = (recipe) => {
    setSelectedRecipe(recipe);
    setIsModalOpen(true);
  };

  const recipeRows = useMemo(() => {
    return [
      ...getRecipesByCategory("mousse"),
      ...getRecipesByCategory("base"),
      ...getRecipesByCategory("filling"),
    ];
  }, []);

  return (
    <div className="landing-page">
      <AddRecipeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        recipe={selectedRecipe}
      />

      <div className="landing-grid">
        <aside className="recipes-sidebar">
          <h2>Opskrifter</h2>
          <button
            className="add-recipe-btn"
            onClick={openAdd}
            title="Tilføj ny opskrift"
          >
            + Tilføj ny opskrift
          </button>

          <div className="recipes-table">
            {recipeRows.map((r) => (
              <div
                key={r.id}
                className="recipe-item"
                onClick={() => openEdit(r)}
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
        </aside>

        <section className="new-cakes-section">
          <h2>Ny kage</h2>
          <div className="cakes-grid">
            {cakeTemplates.map((template) => (
              <Link
                key={template.id}
                to={`/byg-kage?template=${template.id}`}
                className="cake-card"
              >
                <div className="cake-card-image">
                  {template.svgUrl ? (
                    <img
                      src={template.svgUrl}
                      alt={template.name}
                      style={{
                        maxHeight: 70,
                        maxWidth: "90%",
                        display: "block",
                        margin: "0 auto",
                      }}
                    />
                  ) : null}
                </div>
                <p className="cake-card-name">{template.name}</p>
              </Link>
            ))}
          </div>
        </section>

        <aside className="saved-cakes-section">
          <h2>Gemte kager</h2>
          <div className="saved-cakes-grid">
            {savedCakes.map((cake) => (
              <div key={cake.id} className="cake-card-saved">
                <div className="cake-card-image">Kage</div>
                <p className="cake-card-name">{cake.name}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
