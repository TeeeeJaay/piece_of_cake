import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import "../styles/Modal.css";

function recipeToForm(recipe) {
  if (!recipe) {
    return {
      name: "",
      type: "",
      source: "",
      ingredients: "",
      instructions: "",
      color: "",
    };
  }
  const ingredients = (recipe.ingredients || [])
    .map((i) => `${i.amount} ${i.item}`)
    .join("\n");
  const instructions = (recipe.instructions || []).join("\n\n");
  return {
    name: recipe.name || "",
    type: recipe.category || "",
    source: recipe.source || "",
    ingredients,
    instructions,
    color: recipe.colorCode || "",
  };
}

export default function AddRecipeModal({ isOpen, onClose, recipe }) {
  const isEdit = Boolean(recipe);

AddRecipeModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  recipe: PropTypes.object,
};

  const [formData, setFormData] = useState(() => recipeToForm(recipe));

  useEffect(() => {
    setFormData(recipeToForm(recipe));
  }, [recipe]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isEdit) {
      setFormData({
        name: "",
        type: "",
        source: "",
        ingredients: "",
        instructions: "",
        color: "",
      });
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEdit ? "Rediger opskrift" : "Tilføj ny opskrift"}</h2>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="name">Navn</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Skriv navn"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="type">Type</label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
            >
              <option value="">Vælg type</option>
              <option value="mousse">Mousse</option>
              <option value="base">Kagebund</option>
              <option value="filling">Fyld</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="source">Kilde</label>
            <input
              id="source"
              type="text"
              name="source"
              placeholder="Tilføj URL eller navn på kilden til opskriften"
              value={formData.source}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="ingredients">Ingredienser</label>
            <textarea
              id="ingredients"
              name="ingredients"
              placeholder="Tilføj ingredienser til dit kageelement. Lav linjeskift for ny ingrediens ex:&#10;250g mel&#10;500g sukker&#10;etc."
              value={formData.ingredients}
              onChange={handleChange}
              rows={4}
            />
          </div>

          <div className="form-group">
            <label htmlFor="instructions">Fremgangsmåde</label>
            <textarea
              id="instructions"
              name="instructions"
              placeholder="Tilføj fremgangsmåden. Brug linjeskrift til at skabe sektioner."
              value={formData.instructions}
              onChange={handleChange}
              rows={4}
            />
          </div>

          <div className="form-group">
            <label htmlFor="color">Farve</label>
            <div className="color-picker-row">
              <input
                id="color"
                type="color"
                name="color"
                value={formData.color || "#f4c2c2"}
                onChange={handleChange}
                className="color-picker-input"
              />
              <span
                className="color-picker-preview"
                style={{ backgroundColor: formData.color || "#f4c2c2" }}
              />
              <span className="color-picker-value">
                {formData.color || "#f4c2c2"}
              </span>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-secondary">
              Annuller
            </button>
            <button type="submit" className="btn-primary">
              {isEdit ? "Gem ændringer" : "Tilføj opskrift"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
