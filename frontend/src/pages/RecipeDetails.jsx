import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import StarRating from "../components/StarRating";

const difficultyColor = { Easy: "#4caf50", Medium: "#ff9800", Hard: "#f44336" };

function RecipeDetails() {
  const { state: recipe } = useLocation();
  const navigate = useNavigate();

  if (!recipe) { navigate("/home"); return null; }

  return (
    <div style={{ minHeight: "100vh", background: "#f9fbe7" }}>
      <Navbar />
      <div style={{ maxWidth: "820px", margin: "0 auto", padding: "30px 20px" }}>
        <button onClick={() => navigate(-1)} style={{
          background: "white", color: "#4caf50", border: "2px solid #4caf50",
          borderRadius: "20px", padding: "8px 20px", fontWeight: "700",
          cursor: "pointer", marginBottom: "20px", fontSize: "14px", transition: "all 0.2s"
        }}
          onMouseEnter={(e) => { e.target.style.background = "#4caf50"; e.target.style.color = "white"; }}
          onMouseLeave={(e) => { e.target.style.background = "white"; e.target.style.color = "#4caf50"; }}
        >
          ← Back
        </button>

        <div style={{ background: "white", borderRadius: "20px", overflow: "hidden", boxShadow: "0 8px 32px rgba(76,175,80,0.15)" }}>

          {/* Hero Image */}
          <div style={{ position: "relative", height: "360px", overflow: "hidden" }}>
            <img src={recipe.image} alt={recipe.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => { e.target.src = `https://placehold.co/820x360/4caf50/white?text=${encodeURIComponent(recipe.name)}`; }}
            />
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
              padding: "30px 28px 20px"
            }}>
              <h2 style={{ margin: 0, color: "white", fontSize: "30px", fontWeight: "900" }}>{recipe.name}</h2>
              <p style={{ margin: "6px 0 0", color: "rgba(255,255,255,0.85)", fontSize: "14px" }}>{recipe.description}</p>
            </div>
            <span style={{
              position: "absolute", top: "16px", right: "16px",
              background: difficultyColor[recipe.difficulty] || "#4caf50",
              color: "white", borderRadius: "20px", padding: "5px 14px",
              fontSize: "13px", fontWeight: "700"
            }}>{recipe.difficulty}</span>
          </div>

          <div style={{ padding: "28px" }}>

            {/* Rating Section */}
            <div style={{
              background: "#f9fbe7", borderRadius: "14px", padding: "18px 20px",
              marginBottom: "24px", border: "1.5px solid #c8e6c9",
              display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px"
            }}>
              <div>
                <p style={{ margin: "0 0 6px", fontSize: "14px", fontWeight: "700", color: "#2e7d32" }}>
                  ⭐ Rate this Recipe
                </p>
                <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>
                  Click the stars to leave your rating
                </p>
              </div>
              <StarRating recipeId={recipe.id} defaultRating={recipe.rating || 0} reviews={recipe.reviews || 0} size={32} />
            </div>

            {/* Metadata */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "24px" }}>
              {[
                { icon: "👨🍳", val: recipe.author },
                { icon: "⏱️", val: recipe.time },
                { icon: "📅", val: recipe.date },
                { icon: "🍽️", val: `${recipe.servings} servings` },
                { icon: "📍", val: recipe.state },
                { icon: "📂", val: recipe.category },
              ].filter(m => m.val).map(({ icon, val }) => (
                <span key={val} style={{
                  background: "#e8f5e9", color: "#2e7d32", borderRadius: "20px",
                  padding: "5px 14px", fontSize: "13px", fontWeight: "600"
                }}>{icon} {val}</span>
              ))}
            </div>

            {/* Ingredients */}
            {recipe.ingredients && (
              <div style={{ marginBottom: "28px" }}>
                <h4 style={sectionHead}>🧂 Ingredients</h4>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {recipe.ingredients.split(",").map((item, i) => (
                    <span key={i} style={{
                      background: "#f1f8e9", color: "#33691e", padding: "6px 14px",
                      borderRadius: "20px", fontSize: "13px", fontWeight: "600",
                      border: "1px solid #c5e1a5"
                    }}>
                      {item.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Steps */}
            {recipe.steps && (
              <div>
                <h4 style={sectionHead}>📋 Instructions</h4>
                <ol style={{ paddingLeft: "0", margin: 0, listStyle: "none" }}>
                  {recipe.steps.split(".").filter(s => s.trim()).map((step, i) => (
                    <li key={i} style={{
                      display: "flex", gap: "14px", alignItems: "flex-start",
                      marginBottom: "14px", padding: "14px 16px",
                      background: i % 2 === 0 ? "#f9fbe7" : "#f1f8e9",
                      borderRadius: "10px", borderLeft: "4px solid #4caf50"
                    }}>
                      <span style={{
                        background: "#4caf50", color: "white", borderRadius: "50%",
                        width: "26px", height: "26px", display: "flex", alignItems: "center",
                        justifyContent: "center", fontSize: "13px", fontWeight: "800", flexShrink: 0
                      }}>{i + 1}</span>
                      <span style={{ fontSize: "15px", color: "#2d4a2d", lineHeight: "1.6" }}>{step.trim()}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const sectionHead = {
  fontSize: "18px", fontWeight: "800", color: "#2e7d32",
  marginBottom: "14px", paddingBottom: "8px",
  borderBottom: "2px solid #c8e6c9"
};

export default RecipeDetails;
