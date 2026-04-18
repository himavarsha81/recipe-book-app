import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/home");
    } catch {
      setError("Invalid email or password. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'Segoe UI', sans-serif" }}>

      {/* Left Panel */}
      <div style={{
        flex: 1,
        background: "linear-gradient(160deg, #1b5e20, #2e7d32, #43a047, #66bb6a)",
        display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center",
        padding: "40px", color: "white"
      }}>
        <div style={{ fontSize: "80px", marginBottom: "20px" }}>🍽️</div>
        <h1 style={{ fontSize: "36px", fontWeight: "800", margin: "0 0 12px", textAlign: "center", textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
          Recipe Book
        </h1>
        <p style={{ fontSize: "16px", opacity: 0.9, textAlign: "center", maxWidth: "280px", lineHeight: "1.6" }}>
          Discover, create and share your favourite recipes from around the world.
        </p>
        <div style={{ display: "flex", gap: "12px", marginTop: "40px", flexWrap: "wrap", justifyContent: "center" }}>
          {["🥘 Explore", "📖 Save", "👨🍳 Cook"].map((item) => (
            <div key={item} style={{
              background: "rgba(255,255,255,0.2)", borderRadius: "12px",
              padding: "10px 16px", fontSize: "13px", fontWeight: "600", backdropFilter: "blur(6px)"
            }}>{item}</div>
          ))}
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: "24px", marginTop: "48px" }}>
          {[{ num: "25+", label: "Recipes" }, { num: "6", label: "Categories" }, { num: "100%", label: "Free" }].map(({ num, label }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "24px", fontWeight: "900" }}>{num}</div>
              <div style={{ fontSize: "12px", opacity: 0.8 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div style={{
        flex: 1, display: "flex", justifyContent: "center", alignItems: "center",
        background: "#f9fbe7", padding: "40px"
      }}>
        <div style={{ width: "100%", maxWidth: "380px" }}>

          <div style={{ marginBottom: "32px" }}>
            <h2 style={{ fontSize: "28px", fontWeight: "800", color: "#1b5e20", marginBottom: "6px" }}>
              Welcome back 👋
            </h2>
            <p style={{ color: "#66bb6a", fontSize: "14px", margin: 0 }}>
              Login to access your recipe collection
            </p>
          </div>

          {error && (
            <div style={{
              background: "#ffebee", border: "1px solid #ffcdd2", color: "#c62828",
              borderRadius: "10px", padding: "10px 14px", fontSize: "13px", marginBottom: "16px"
            }}>{error}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "18px" }}>
              <label style={labelStyle}>Email Address</label>
              <input type="email" placeholder="you@example.com" value={email}
                onChange={(e) => setEmail(e.target.value)} required style={inputStyle}
                onFocus={(e) => e.target.style.borderColor = "#4caf50"}
                onBlur={(e) => e.target.style.borderColor = "#c8e6c9"}
              />
            </div>

            <div style={{ marginBottom: "28px" }}>
              <label style={labelStyle}>Password</label>
              <div style={{ position: "relative" }}>
                <input type={showPass ? "text" : "password"} placeholder="Enter your password"
                  value={password} onChange={(e) => setPassword(e.target.value)} required
                  style={{ ...inputStyle, paddingRight: "44px" }}
                  onFocus={(e) => e.target.style.borderColor = "#4caf50"}
                  onBlur={(e) => e.target.style.borderColor = "#c8e6c9"}
                />
                <span onClick={() => setShowPass(!showPass)} style={{
                  position: "absolute", right: "14px", top: "50%",
                  transform: "translateY(-50%)", cursor: "pointer", fontSize: "16px"
                }}>
                  {showPass ? "🙈" : "👁️"}
                </span>
              </div>
            </div>

            <button type="submit" disabled={loading} style={btnStyle(loading)}
              onMouseEnter={(e) => { if (!loading) e.target.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; }}>
              {loading ? "Logging in..." : "Login →"}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "24px" }}>
            <span style={{ color: "#888", fontSize: "14px" }}>Don't have an account? </span>
            <span onClick={() => navigate("/register")}
              style={{ color: "#2e7d32", fontWeight: "700", cursor: "pointer", fontSize: "14px" }}>
              Sign Up
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const labelStyle = { fontSize: "13px", fontWeight: "700", color: "#2e7d32", display: "block", marginBottom: "6px" };
const inputStyle = {
  width: "100%", padding: "12px 14px", border: "1.5px solid #c8e6c9",
  borderRadius: "10px", fontSize: "14px", outline: "none",
  transition: "border-color 0.2s", boxSizing: "border-box", background: "#ffffff"
};
const btnStyle = (loading) => ({
  width: "100%", padding: "13px",
  background: loading ? "#a5d6a7" : "linear-gradient(135deg, #2e7d32, #4caf50)",
  color: "white", border: "none", borderRadius: "12px", fontSize: "15px",
  fontWeight: "700", cursor: loading ? "not-allowed" : "pointer",
  boxShadow: "0 4px 15px rgba(76,175,80,0.35)", transition: "transform 0.15s"
});

export default Login;
