import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import StarRating from "../components/StarRating";
import { RECIPES } from "../data/recipes";

function Home() {
  const navigate = useNavigate();
  const [userRecipes, setUserRecipes] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("userRecipes") || "[]");
    setUserRecipes(stored);
  }, []);

  const handleDelete = (id) => {
    const updated = userRecipes.filter((r) => r.id !== id);
    localStorage.setItem("userRecipes", JSON.stringify(updated));
    setUserRecipes(updated);
  };

  const allRecipes = [...RECIPES, ...userRecipes];

  return (
    <div style={{ minHeight: "100vh", background: "#f9fbe7" }}>
      <Navbar />

      {/* Hero Banner */}
      <div style={{
        background: "linear-gradient(135deg, #2e7d32, #43a047, #66bb6a)",
        padding: "50px 30px", textAlign: "center", color: "white"
      }}>
        <h1 style={{ fontSize: "38px", fontWeight: "900", margin: "0 0 12px", textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
          🍽️ Discover Amazing Recipes
        </h1>
        <p style={{ fontSize: "16px", opacity: 0.9, margin: "0 0 24px" }}>
          Explore {allRecipes.length} handpicked recipes with step-by-step instructions
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <button onClick={() => navigate("/search")} style={{
            background: "white", color: "#2e7d32", border: "none",
            borderRadius: "25px", padding: "12px 32px", fontWeight: "800",
            fontSize: "15px", cursor: "pointer", boxShadow: "0 4px 16px rgba(0,0,0,0.15)"
          }}>
            Browse All Recipes →
          </button>
          <button onClick={() => navigate("/add")} style={{
            background: "transparent", color: "white",
            border: "2px solid white", borderRadius: "25px",
            padding: "12px 32px", fontWeight: "800",
            fontSize: "15px", cursor: "pointer"
          }}>
            ➕ Add Recipe
          </button>
        </div>
      </div>

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "36px 20px" }}>

        {/* Your Recipes Section */}
        {userRecipes.length > 0 && (
          <div style={{ marginBottom: "36px" }}>
            <h3 style={{ margin: "0 0 16px", fontSize: "20px", fontWeight: "800", color: "#2e7d32" }}>
              ⭐ Your Recipes ({userRecipes.length})
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "24px" }}>
              {userRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} navigate={navigate} onDelete={handleDelete} isUserRecipe />
              ))}
            </div>
            <hr style={{ margin: "32px 0", borderColor: "#c8e6c9" }} />
          </div>
        )}

        {/* All Built-in Recipes */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "800", color: "#1b5e20" }}>🍲 All Recipes</h2>
            <p style={{ margin: "4px 0 0", color: "#66bb6a", fontSize: "14px" }}>{RECIPES.length} recipes</p>
          </div>
          <button onClick={() => navigate("/add")} style={{
            background: "linear-gradient(135deg, #2e7d32, #4caf50)",
            color: "white", border: "none", borderRadius: "10px",
            padding: "10px 22px", fontWeight: "700", cursor: "pointer",
            fontSize: "14px", boxShadow: "0 4px 12px rgba(76,175,80,0.3)"
          }}>
            ➕ Add Recipe
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "24px" }}>
          {RECIPES.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} navigate={navigate} />
          ))}
        </div>
      </div>
    </div>
  );
}

function RecipeCard({ recipe, navigate, onDelete, isUserRecipe }) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div
      className="recipe-card"
      style={{
        background: "white", borderRadius: "16px", overflow: "hidden",
        boxShadow: "0 4px 16px rgba(76,175,80,0.1)",
        transition: "transform 0.2s, box-shadow 0.2s"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 16px 32px rgba(76,175,80,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 16px rgba(76,175,80,0.1)";
      }}
    >
      {/* Image */}
      <div
        onClick={() => navigate(`/recipe/${recipe.id}`, { state: recipe })}
        style={{ position: "relative", height: "200px", overflow: "hidden", cursor: "pointer" }}
      >
        <img src={recipe.image} alt={recipe.name}
          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s" }}
          onMouseEnter={(e) => e.target.style.transform = "scale(1.06)"}
          onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
          onError={(e) => { e.target.src = `https://placehold.co/400x250/4caf50/white?text=${encodeURIComponent(recipe.name)}`; }}
        />
        <span style={{
          position: "absolute", top: "10px", left: "10px",
          background: "rgba(0,0,0,0.55)", color: "white",
          borderRadius: "20px", padding: "3px 10px", fontSize: "11px", fontWeight: "600"
        }}>📂 {recipe.category}</span>
        {isUserRecipe && (
          <span style={{
            position: "absolute", top: "10px", right: "10px",
            background: "#4caf50", color: "white",
            borderRadius: "20px", padding: "3px 10px", fontSize: "11px", fontWeight: "700"
          }}>⭐ Yours</span>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: "16px" }}>
        <h5
          onClick={() => navigate(`/recipe/${recipe.id}`, { state: recipe })}
          style={{ margin: "0 0 6px", fontSize: "16px", fontWeight: "800", color: "#1b5e20", cursor: "pointer" }}
        >
          {recipe.name}
        </h5>

        {/* Star Rating */}
        <div style={{ marginBottom: "8px" }}>
          <StarRating recipeId={recipe.id} defaultRating={recipe.rating || 0} reviews={recipe.reviews || 0} size={18} />
        </div>

        <p style={{ margin: "0 0 10px", fontSize: "13px", color: "#777", lineHeight: "1.5" }}>
          {recipe.description?.slice(0, 70)}...
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{
            fontSize: "12px", color: "#4caf50", background: "#e8f5e9",
            padding: "3px 10px", borderRadius: "20px", fontWeight: "600"
          }}>📍 {recipe.state || "India"}</span>
          <span style={{ fontSize: "12px", color: "#888" }}>⏱️ {recipe.time || "—"}</span>
        </div>

        {/* Delete — user recipes only */}
        {isUserRecipe && (
          <div style={{ marginTop: "12px" }}>
            {!confirmDelete ? (
              <button onClick={() => setConfirmDelete(true)} style={{
                width: "100%", padding: "8px", background: "transparent",
                color: "#e53935", border: "1.5px solid #e53935",
                borderRadius: "8px", fontWeight: "700", cursor: "pointer", fontSize: "13px"
              }}
                onMouseEnter={(e) => { e.target.style.background = "#ffebee"; }}
                onMouseLeave={(e) => { e.target.style.background = "transparent"; }}
              >
                🗑️ Delete Recipe
              </button>
            ) : (
              <div style={{ display: "flex", gap: "8px" }}>
                <button onClick={() => onDelete(recipe.id)} style={{
                  flex: 1, padding: "8px", background: "#e53935",
                  color: "white", border: "none", borderRadius: "8px",
                  fontWeight: "700", cursor: "pointer", fontSize: "13px"
                }}>✓ Confirm</button>
                <button onClick={() => setConfirmDelete(false)} style={{
                  flex: 1, padding: "8px", background: "#f5f5f5",
                  color: "#555", border: "none", borderRadius: "8px",
                  fontWeight: "700", cursor: "pointer", fontSize: "13px"
                }}>✕ Cancel</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
