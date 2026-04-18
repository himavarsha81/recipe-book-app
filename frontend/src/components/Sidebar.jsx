import { CATEGORIES } from "../data/recipes";

function Sidebar({ search, onSearch, activeCategory, onCategory }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

      {/* Search Box */}
      <div style={cardStyle}>
        <h6 style={sectionTitle}>🔍 Search Recipes</h6>
        <div style={{ display: "flex", gap: "8px" }}>
          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Type a recipe..."
            style={{
              flex: 1, padding: "9px 12px", borderRadius: "8px",
              border: "1.5px solid #c8e6c9", outline: "none",
              fontSize: "13px", background: "#f9fbe7"
            }}
            onFocus={(e) => e.target.style.borderColor = "#4caf50"}
            onBlur={(e) => e.target.style.borderColor = "#c8e6c9"}
          />
          <button style={{
            background: "linear-gradient(135deg, #4caf50, #66bb6a)",
            color: "white", border: "none", borderRadius: "8px",
            padding: "9px 14px", cursor: "pointer", fontWeight: "700", fontSize: "13px"
          }}>
            Search
          </button>
        </div>
      </div>

      {/* Categories */}
      <div style={cardStyle}>
        <h6 style={sectionTitle}>📂 Categories</h6>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <div
            onClick={() => onCategory("")}
            style={catItemStyle(activeCategory === "")}
          >
            <span>🍽️ All Recipes</span>
            <span style={badgeStyle(activeCategory === "")}>All</span>
          </div>
          {CATEGORIES.map((cat) => (
            <div key={cat.name}
              onClick={() => onCategory(cat.name)}
              style={catItemStyle(activeCategory === cat.name)}
            >
              <span>{cat.icon} {cat.name}</span>
              <span style={badgeStyle(activeCategory === cat.name)}>{cat.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Tips */}
      <div style={{ ...cardStyle, background: "linear-gradient(135deg, #e8f5e9, #f1f8e9)" }}>
        <h6 style={sectionTitle}>💡 Quick Tips</h6>
        <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "13px", color: "#388e3c", lineHeight: "1.8" }}>
          <li>Click any recipe to view full details</li>
          <li>Use search to find by name</li>
          <li>Filter by category on the left</li>
        </ul>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "white", borderRadius: "14px",
  padding: "18px", boxShadow: "0 4px 16px rgba(76,175,80,0.1)"
};

const sectionTitle = {
  margin: "0 0 14px", fontSize: "14px", fontWeight: "700",
  color: "#2e7d32", textTransform: "uppercase", letterSpacing: "0.5px"
};

const catItemStyle = (active) => ({
  display: "flex", justifyContent: "space-between", alignItems: "center",
  padding: "9px 12px", borderRadius: "8px", cursor: "pointer",
  background: active ? "#e8f5e9" : "transparent",
  color: active ? "#2e7d32" : "#555",
  fontWeight: active ? "700" : "500",
  fontSize: "14px", transition: "all 0.15s",
  border: active ? "1.5px solid #a5d6a7" : "1.5px solid transparent"
});

const badgeStyle = (active) => ({
  background: active ? "#4caf50" : "#e8f5e9",
  color: active ? "white" : "#4caf50",
  borderRadius: "12px", padding: "2px 9px",
  fontSize: "12px", fontWeight: "700"
});

export default Sidebar;
