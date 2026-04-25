import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Opskrift.css";

export default function Opskrift() {
  const [recipeData, setRecipeData] = useState(null);
  const [activeTab, setActiveTab] = useState("total");

  useEffect(() => {
    // Mock recipe data based on what would be passed from BygDinKage
    setRecipeData({
      name: "Min opskrift",
      workTime: "2 timer",
      totalTime: "min 10 timer",
      ingredients: [
        {
          name: "Brownie",
          items: [
            { item: "Mørk chokolade", amount: "300 g" },
            { item: "Smør", amount: "200 g" },
            { item: "Sukker", amount: "250 g" },
            { item: "Æg", amount: "4 stk" },
            { item: "Mel", amount: "100 g" },
          ],
        },
        {
          name: "Vanilje mousse",
          items: [
            { item: "Fløde", amount: "250 ml" },
            { item: "Mascarpone", amount: "250 g" },
            { item: "Vanilje stang", amount: "1" },
            { item: "Sukker", amount: "50 g" },
          ],
        },
        {
          name: "Hindbær mousse",
          items: [
            { item: "Fløde", amount: "250 ml" },
            { item: "Mascarpone", amount: "250 g" },
            { item: "Hindbær pulver", amount: "50 g" },
            { item: "Sukker", amount: "50 g" },
          ],
        },
      ],
      instructions: [
        {
          name: "Brownie",
          steps: [
            "Smelts chokoladen med smør i vandbad",
            "Bland sukker og æg",
            "Folder mel ind",
            "Bag ved 180°C i 25-30 min",
          ],
        },
        {
          name: "Vanilje mousse",
          steps: [
            "Skrab vanilje ud af stangen",
            "Pisk fløde til stive toppe",
            "Bland mascarpone med vanilje og sukker",
            "Fold fløden forsigtigt ind",
          ],
        },
        {
          name: "Hindbær mousse",
          steps: [
            "Pisk fløde til stive toppe",
            "Bland mascarpone med hindbær pulver og sukker",
            "Fold fløden ind forsigtigt",
          ],
        },
      ],
    });
  }, []);

  if (!recipeData) {
    return <div className="opskrift-page">Indlæser...</div>;
  }

  return (
    <div className="opskrift-page">
      <div className="opskrift-header">
        <Link to="/byg-kage" className="back-link">
          ← Tilbage til byg kage
        </Link>
      </div>

      <div className="opskrift-container">
        <h1>{recipeData.name}</h1>

        <div className="recipe-timing">
          <div className="timing-item">
            <span className="label">Arbejdstid:</span>
            <span className="value">{recipeData.workTime}</span>
          </div>
          <div className="timing-item">
            <span className="label">I alt:</span>
            <span className="value">{recipeData.totalTime}</span>
          </div>
        </div>

        {/* Ingredients Section */}
        <section className="recipe-section">
          <h2>Ingredienser</h2>

          <div className="ingredient-tabs">
            <button
              className={`tab-btn ${activeTab === "total" ? "active" : ""}`}
              onClick={() => setActiveTab("total")}
            >
              I alt
            </button>
            <button
              className={`tab-btn ${activeTab === "separate" ? "active" : ""}`}
              onClick={() => setActiveTab("separate")}
            >
              Separat
            </button>
          </div>

          <div className="tab-content">
            {activeTab === "total" ? (
              <div className="ingredients-total">
                {recipeData.ingredients.map((section, idx) => (
                  <div key={idx} className="ingredient-block">
                    <h4>{section.name}</h4>
                    <ul className="ingredients-list">
                      {section.items.map((ing, i) => (
                        <li key={i}>
                          <input type="checkbox" id={`ing-${idx}-${i}`} />
                          <label htmlFor={`ing-${idx}-${i}`}>
                            <span className="item">{ing.item}</span>
                            <span className="amount">{ing.amount}</span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="ingredients-separate">
                {recipeData.ingredients.map((section, idx) => (
                  <div key={idx} className="ingredient-block">
                    <h4>{section.name}</h4>
                    <ul className="ingredients-list">
                      {section.items.map((ing, i) => (
                        <li key={i}>
                          <input type="checkbox" id={`ing-sep-${idx}-${i}`} />
                          <label htmlFor={`ing-sep-${idx}-${i}`}>
                            <span className="item">{ing.item}</span>
                            <span className="amount">{ing.amount}</span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Instructions Section */}
        <section className="recipe-section">
          <h2>Fremgangsmåde</h2>
          <div className="instructions-content">
            {recipeData.instructions.map((section, idx) => (
              <div key={idx} className="instruction-block">
                <h3>{section.name}</h3>
                <ol className="instruction-steps">
                  {section.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
