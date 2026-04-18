import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import RecipeCard from "../components/RecipeCard";
import { RECIPES } from "../data/recipes";

function SearchPage() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [activeCategory, setActiveCategory] = useState("");
  const [userRecipes, setUserRecipes] = useState([]);

  useEffect(() => {
    setSearch(searchParams.get("q") || "");
  }, [searchParams]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("userRecipes") || "[]");
    setUserRecipes(stored);
  }, []);

  const allRecipes = [...RECIPES, ...userRecipes];

  const filtered = allRecipes.filter((r) => {
    const matchSearch = search === "" ||
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.ingredients.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "" || r.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#f9fbe7" }}>
      <Navbar />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "30px 20px" }}>

        {/* Results Title */}
        <div style={{ marginBottom: "24px" }}>
          <h4 style={{ margin: 0, fontSize: "18px", color: "#555", fontWeight: "500" }}>
            {search
              ? <>Showing results for <span style={{ color: "#4caf50", fontWeight: "800" }}>"{search}"</span></>
              : activeCategory
                ? <>Showing <span style={{ color: "#4caf50", fontWeight: "800" }}>{activeCategory}</span> recipes</>
                : <span style={{ color: "#2e7d32", fontWeight: "700" }}>All Recipes</span>
            }
            <span style={{ marginLeft: "10px", fontSize: "14px", color: "#888" }}>
              ({filtered.length} found)
            </span>
          </h4>
        </div>

        {/* Split Layout */}
        <div style={{ display: "flex", gap: "28px", alignItems: "flex-start" }}>

          {/* Sidebar 30% */}
          <div style={{ width: "30%", flexShrink: 0, position: "sticky", top: "84px" }}>
            <Sidebar
              search={search}
              onSearch={setSearch}
              activeCategory={activeCategory}
              onCategory={setActiveCategory}
            />
          </div>

          {/* Recipe List 70% */}
          <div style={{ flex: 1 }}>
            {filtered.length === 0 ? (
              <div style={{
                background: "white", borderRadius: "14px", padding: "60px",
                textAlign: "center", boxShadow: "0 4px 16px rgba(76,175,80,0.1)"
              }}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>🍽️</div>
                <h5 style={{ color: "#2e7d32", fontWeight: "700" }}>No recipes found</h5>
                <p style={{ color: "#888", fontSize: "14px" }}>Try a different search term or category</p>
              </div>
            ) : (
              filtered.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} keyword={search} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchPage;
