import { useNavigate } from "react-router-dom";

const difficultyColor = { Easy: "#4caf50", Medium: "#ff9800", Hard: "#f44336" };

function RecipeCard({ recipe, keyword }) {
  const navigate = useNavigate();

  const highlight = (text) => {
    if (!keyword) return text;
    const regex = new RegExp(`(${keyword})`, "gi");
    return text.split(regex).map((part, i) =>
      regex.test(part)
        ? <mark key={i} style={{ background: "#c8e6c9", color: "#1b5e20", borderRadius: "3px", padding: "0 2px" }}>{part}</mark>
        : part
    );
  };

  return (
    <div className="recipe-card" style={{
      background: "white", borderRadius: "14px", overflow: "hidden",
      boxShadow: "0 4px 16px rgba(76,175,80,0.1)",
      transition: "transform 0.2s, box-shadow 0.2s", marginBottom: "24px"
    }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 12px 32px rgba(76,175,80,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 16px rgba(76,175,80,0.1)";
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", overflow: "hidden", height: "220px" }}>
        <img src={recipe.image} alt={recipe.name}
          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s" }}
          onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
          onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
          onError={(e) => { e.target.src = `https://placehold.co/600x400/4caf50/white?text=${encodeURIComponent(recipe.name)}`; }}
        />
        <span style={{
          position: "absolute", top: "12px", right: "12px",
          background: difficultyColor[recipe.difficulty] || "#4caf50",
          color: "white", borderRadius: "20px", padding: "4px 12px",
          fontSize: "12px", fontWeight: "700"
        }}>{recipe.difficulty}</span>
        <span style={{
          position: "absolute", top: "12px", left: "12px",
          background: "rgba(0,0,0,0.55)", color: "white",
          borderRadius: "20px", padding: "4px 12px", fontSize: "12px", fontWeight: "600"
        }}>📂 {recipe.category}</span>
      </div>

      {/* Content */}
      <div style={{ padding: "18px" }}>
        <h5 style={{ margin: "0 0 10px", fontSize: "19px", fontWeight: "800", color: "#1b5e20" }}>
          {highlight(recipe.name)}
        </h5>

        {/* Metadata */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "12px" }}>
          {[
            { icon: "👨‍🍳", val: recipe.author },
            { icon: "⏱️", val: recipe.time },
            { icon: "📅", val: recipe.date },
            { icon: "🍽️", val: `${recipe.servings} servings` },
            { icon: "📍", val: recipe.state },
          ].map(({ icon, val }) => (
            <span key={val} style={{
              fontSize: "12px", color: "#555", background: "#f1f8e9",
              padding: "3px 10px", borderRadius: "20px", fontWeight: "500"
            }}>{icon} {val}</span>
          ))}
        </div>

        <p style={{ margin: "0 0 16px", fontSize: "14px", color: "#666", lineHeight: "1.6" }}>
          {highlight(recipe.description)}
        </p>

        <button
          onClick={() => navigate(`/recipe/${recipe.id}`, { state: recipe })}
          style={{
            background: "transparent", color: "#4caf50",
            border: "2px solid #4caf50", borderRadius: "20px",
            padding: "7px 20px", fontWeight: "700", cursor: "pointer",
            fontSize: "13px", transition: "all 0.2s"
          }}
          onMouseEnter={(e) => { e.target.style.background = "#4caf50"; e.target.style.color = "white"; }}
          onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.color = "#4caf50"; }}
        >
          Read More →
        </button>
      </div>
    </div>
  );
}

export default RecipeCard;
