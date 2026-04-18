import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import Navbar from "../components/Navbar";
import { CATEGORIES } from "../data/recipes";

const DIFFICULTIES = ["Easy", "Medium", "Hard"];

function AddRecipe() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", state: "", category: "", author: "", time: "",
    servings: "", difficulty: "Easy", image: "",
    ingredients: "", description: "", steps: ""
  });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())        e.name = "Recipe name is required";
    if (!form.category)           e.category = "Please select a category";
    if (!form.ingredients.trim()) e.ingredients = "Ingredients are required";
    if (!form.steps.trim())       e.steps = "Cooking steps are required";
    if (!form.description.trim()) e.description = "Short description is required";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    const existing = JSON.parse(localStorage.getItem("userRecipes") || "[]");
    const newRecipe = {
      ...form,
      id: `user_${Date.now()}`,
      servings: Number(form.servings) || 2,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      author: form.author || auth.currentUser?.displayName || "You",
      image: form.image || `https://placehold.co/600x400/4caf50/white?text=${encodeURIComponent(form.name)}`
    };
    localStorage.setItem("userRecipes", JSON.stringify([...existing, newRecipe]));
    setSaved(true);
    setTimeout(() => navigate("/home"), 1200);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f9fbe7" }}>
      <Navbar />
      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "30px 20px" }}>

        <button onClick={() => navigate(-1)} style={backBtn}
          onMouseEnter={(e) => { e.target.style.background = "#4caf50"; e.target.style.color = "white"; }}
          onMouseLeave={(e) => { e.target.style.background = "white"; e.target.style.color = "#4caf50"; }}>
          ← Back
        </button>

        <div style={{ background: "white", borderRadius: "20px", padding: "36px", boxShadow: "0 8px 32px rgba(76,175,80,0.12)" }}>

          {/* Header */}
          <div style={{ marginBottom: "28px", borderBottom: "2px solid #e8f5e9", paddingBottom: "18px" }}>
            <h2 style={{ margin: 0, fontSize: "24px", fontWeight: "900", color: "#1b5e20" }}>➕ Add New Recipe</h2>
            <p style={{ margin: "6px 0 0", color: "#888", fontSize: "14px" }}>Fill in the details below to share your recipe</p>
          </div>

          {saved && (
            <div style={{
              background: "#e8f5e9", border: "1px solid #a5d6a7", color: "#2e7d32",
              borderRadius: "10px", padding: "12px 16px", marginBottom: "20px",
              fontWeight: "600", fontSize: "14px"
            }}>
              ✅ Recipe saved! Redirecting to home...
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Row 1 — Name + Category */}
            <div style={row}>
              <div style={half}>
                <label style={label}>Recipe Name *</label>
                <input name="name" value={form.name} onChange={handleChange}
                  placeholder="e.g. Chicken Tikka Masala" style={inputStyle(errors.name)} />
                {errors.name && <span style={errStyle}>{errors.name}</span>}
              </div>
              <div style={half}>
                <label style={label}>Category *</label>
                <select name="category" value={form.category} onChange={handleChange} style={inputStyle(errors.category)}>
                  <option value="">Select category</option>
                  {CATEGORIES.map(c => <option key={c.name} value={c.name}>{c.icon} {c.name}</option>)}
                </select>
                {errors.category && <span style={errStyle}>{errors.category}</span>}
              </div>
            </div>

            {/* Row 2 — State + Author */}
            <div style={row}>
              <div style={half}>
                <label style={label}>State / Region</label>
                <input name="state" value={form.state} onChange={handleChange}
                  placeholder="e.g. Punjab, Maharashtra" style={inputStyle()} />
              </div>
              <div style={half}>
                <label style={label}>Author Name</label>
                <input name="author" value={form.author} onChange={handleChange}
                  placeholder="e.g. Chef Ravi" style={inputStyle()} />
              </div>
            </div>

            {/* Row 3 — Time + Servings + Difficulty */}
            <div style={row}>
              <div style={{ flex: 1 }}>
                <label style={label}>Cook Time</label>
                <input name="time" value={form.time} onChange={handleChange}
                  placeholder="e.g. 45 mins" style={inputStyle()} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={label}>Servings</label>
                <input name="servings" type="number" min="1" value={form.servings} onChange={handleChange}
                  placeholder="e.g. 4" style={inputStyle()} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={label}>Difficulty</label>
                <select name="difficulty" value={form.difficulty} onChange={handleChange} style={inputStyle()}>
                  {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>

            {/* Image URL */}
            <div style={{ marginBottom: "18px" }}>
              <label style={label}>Image URL <span style={{ color: "#aaa", fontWeight: "400" }}>(optional)</span></label>
              <input name="image" value={form.image} onChange={handleChange}
                placeholder="Paste a direct image URL, or leave blank for a placeholder"
                style={inputStyle()} />
              {form.image && (
                <img src={form.image} alt="preview"
                  style={{ marginTop: "10px", width: "100%", height: "160px", objectFit: "cover", borderRadius: "10px", border: "1px solid #c8e6c9" }}
                  onError={(e) => { e.target.style.display = "none"; }}
                />
              )}
            </div>

            {/* Description */}
            <div style={{ marginBottom: "18px" }}>
              <label style={label}>Short Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={2}
                placeholder="A brief description of the recipe (1-2 sentences)"
                style={{ ...inputStyle(errors.description), resize: "vertical" }} />
              {errors.description && <span style={errStyle}>{errors.description}</span>}
            </div>

            {/* Ingredients */}
            <div style={{ marginBottom: "18px" }}>
              <label style={label}>Ingredients * <span style={{ color: "#aaa", fontWeight: "400" }}>(comma separated)</span></label>
              <textarea name="ingredients" value={form.ingredients} onChange={handleChange} rows={3}
                placeholder="e.g. Chicken, Butter, Tomato, Cream, Garlic, Ginger, Salt"
                style={{ ...inputStyle(errors.ingredients), resize: "vertical" }} />
              {errors.ingredients && <span style={errStyle}>{errors.ingredients}</span>}
              {form.ingredients && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "8px" }}>
                  {form.ingredients.split(",").filter(i => i.trim()).map((item, i) => (
                    <span key={i} style={{
                      background: "#e8f5e9", color: "#2e7d32", borderRadius: "20px",
                      padding: "3px 10px", fontSize: "12px", fontWeight: "600", border: "1px solid #c8e6c9"
                    }}>{item.trim()}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Steps */}
            <div style={{ marginBottom: "28px" }}>
              <label style={label}>Cooking Steps * <span style={{ color: "#aaa", fontWeight: "400" }}>(separate each step with a period)</span></label>
              <textarea name="steps" value={form.steps} onChange={handleChange} rows={5}
                placeholder="e.g. Marinate chicken for 1 hour. Heat oil in a pan. Add onions and fry until golden. Add spices and cook for 2 minutes. Add chicken and cook through."
                style={{ ...inputStyle(errors.steps), resize: "vertical" }} />
              {errors.steps && <span style={errStyle}>{errors.steps}</span>}
            </div>

            {/* Submit */}
            <button type="submit" style={{
              width: "100%", padding: "14px",
              background: "linear-gradient(135deg, #2e7d32, #4caf50)",
              color: "white", border: "none", borderRadius: "12px",
              fontSize: "16px", fontWeight: "800", cursor: "pointer",
              boxShadow: "0 4px 16px rgba(76,175,80,0.35)", transition: "transform 0.15s"
            }}
              onMouseEnter={(e) => e.target.style.transform = "translateY(-2px)"}
              onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
            >
              🍽️ Save Recipe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const row   = { display: "flex", gap: "16px", marginBottom: "18px" };
const half  = { flex: 1 };
const label = { fontSize: "13px", fontWeight: "700", color: "#2e7d32", display: "block", marginBottom: "6px" };
const errStyle = { fontSize: "12px", color: "#e53935", marginTop: "4px", display: "block" };
const backBtn = {
  background: "white", color: "#4caf50", border: "2px solid #4caf50",
  borderRadius: "20px", padding: "8px 20px", fontWeight: "700",
  cursor: "pointer", marginBottom: "20px", fontSize: "14px", transition: "all 0.2s"
};
const inputStyle = (err) => ({
  width: "100%", padding: "11px 14px",
  border: `1.5px solid ${err ? "#e53935" : "#c8e6c9"}`,
  borderRadius: "10px", fontSize: "14px", outline: "none",
  background: "#fafffe", boxSizing: "border-box",
  fontFamily: "'Segoe UI', sans-serif", transition: "border-color 0.2s"
});

export default AddRecipe;
