import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await updateProfile(cred.user, { displayName: form.name });
      navigate("/home");
    } catch (err) {
      setError(err.message);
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
        <div style={{ fontSize: "80px", marginBottom: "20px" }}>👨🍳</div>
        <h1 style={{ fontSize: "34px", fontWeight: "800", margin: "0 0 12px", textAlign: "center", textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
          Join Recipe Book
        </h1>
        <p style={{ fontSize: "16px", opacity: 0.9, textAlign: "center", maxWidth: "280px", lineHeight: "1.6" }}>
          Create your free account and start building your personal recipe collection today.
        </p>
        <div style={{ marginTop: "40px", display: "flex", flexDirection: "column", gap: "12px", width: "100%", maxWidth: "260px" }}>
          {[
            { icon: "✅", text: "Save unlimited recipes" },
            { icon: "🔍", text: "Search & filter easily" },
            { icon: "📂", text: "Browse by category" },
            { icon: "📱", text: "Access from anywhere" },
          ].map((item) => (
            <div key={item.text} style={{
              display: "flex", alignItems: "center", gap: "10px",
              background: "rgba(255,255,255,0.2)", borderRadius: "10px",
              padding: "10px 14px", fontSize: "13px", fontWeight: "600", backdropFilter: "blur(6px)"
            }}>
              <span>{item.icon}</span><span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div style={{
        flex: 1, display: "flex", justifyContent: "center", alignItems: "center",
        background: "#f9fbe7", padding: "40px", overflowY: "auto"
      }}>
        <div style={{ width: "100%", maxWidth: "380px" }}>

          <div style={{ marginBottom: "28px" }}>
            <h2 style={{ fontSize: "28px", fontWeight: "800", color: "#1b5e20", marginBottom: "6px" }}>
              Create Account 🎉
            </h2>
            <p style={{ color: "#66bb6a", fontSize: "14px", margin: 0 }}>
              Fill in the details below to get started
            </p>
          </div>

          {error && (
            <div style={{
              background: "#ffebee", border: "1px solid #ffcdd2", color: "#c62828",
              borderRadius: "10px", padding: "10px 14px", fontSize: "13px", marginBottom: "16px"
            }}>{error}</div>
          )}

          <form onSubmit={handleSubmit}>
            {[
              { label: "Full Name", name: "name", type: "text", placeholder: "John Doe" },
              { label: "Email Address", name: "email", type: "email", placeholder: "you@example.com" },
            ].map(({ label, name, type, placeholder }) => (
              <div key={name} style={{ marginBottom: "16px" }}>
                <label style={labelStyle}>{label}</label>
                <input type={type} name={name} placeholder={placeholder}
                  value={form[name]} onChange={handleChange} required style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = "#4caf50"}
                  onBlur={(e) => e.target.style.borderColor = "#c8e6c9"}
                />
              </div>
            ))}

            <div style={{ marginBottom: "16px" }}>
              <label style={labelStyle}>Password</label>
              <div style={{ position: "relative" }}>
                <input type={showPass ? "text" : "password"} name="password"
                  placeholder="Min. 6 characters" value={form.password} onChange={handleChange}
                  required style={{ ...inputStyle, paddingRight: "44px" }}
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

            <div style={{ marginBottom: "28px" }}>
              <label style={labelStyle}>Confirm Password</label>
              <input type="password" name="confirm" placeholder="Re-enter your password"
                value={form.confirm} onChange={handleChange} required style={inputStyle}
                onFocus={(e) => e.target.style.borderColor = "#4caf50"}
                onBlur={(e) => e.target.style.borderColor = "#c8e6c9"}
              />
            </div>

            <button type="submit" disabled={loading} style={btnStyle(loading)}
              onMouseEnter={(e) => { if (!loading) e.target.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; }}>
              {loading ? "Creating Account..." : "Create Account →"}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "24px" }}>
            <span style={{ color: "#888", fontSize: "14px" }}>Already have an account? </span>
            <span onClick={() => navigate("/")}
              style={{ color: "#2e7d32", fontWeight: "700", cursor: "pointer", fontSize: "14px" }}>
              Login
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

export default Register;
