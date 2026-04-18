import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

function Navbar() {
  const [searchVal, setSearchVal] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) navigate(`/search?q=${encodeURIComponent(searchVal.trim())}`);
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <nav style={{
      background: "linear-gradient(90deg, #2e7d32, #43a047, #66bb6a)",
      padding: "0 30px", display: "flex", alignItems: "center",
      justifyContent: "space-between", height: "64px",
      boxShadow: "0 4px 16px rgba(46,125,50,0.3)", position: "sticky", top: 0, zIndex: 1000
    }}>
      {/* Logo */}
      <div onClick={() => navigate("/home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ fontSize: "26px" }}>🍽️</span>
        <span style={{ color: "white", fontWeight: "800", fontSize: "20px", letterSpacing: "0.5px" }}>Recipe Book</span>
      </div>

      {/* Nav Links */}
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <button onClick={() => navigate("/home")} style={navLinkStyle}>Home</button>
        <button onClick={() => navigate("/search")} style={navLinkStyle}>Recipes</button>
        <button onClick={() => navigate("/add")} style={{
          background: "white", color: "#2e7d32", border: "none",
          borderRadius: "8px", padding: "8px 16px", fontWeight: "800",
          cursor: "pointer", fontSize: "14px"
        }}>➕ Add Recipe</button>
      </div>

      {/* Search + Logout */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <form onSubmit={handleSearch} style={{ display: "flex", alignItems: "center" }}>
          <input
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            placeholder="Search recipes..."
            style={{
              padding: "7px 14px", borderRadius: "20px 0 0 20px",
              border: "none", outline: "none", fontSize: "13px",
              width: "180px", background: "rgba(255,255,255,0.9)"
            }}
          />
          <button type="submit" style={{
            padding: "7px 14px", borderRadius: "0 20px 20px 0",
            background: "#1b5e20", color: "white", border: "none",
            cursor: "pointer", fontSize: "13px", fontWeight: "600"
          }}>🔍</button>
        </form>
        <button onClick={handleLogout} style={{
          background: "white", color: "#2e7d32", border: "none",
          borderRadius: "20px", padding: "7px 18px", fontWeight: "700",
          cursor: "pointer", fontSize: "13px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
        }}>
          Logout
        </button>
      </div>
    </nav>
  );
}

const navLinkStyle = {
  background: "transparent", color: "white", border: "none",
  padding: "8px 14px", borderRadius: "8px", cursor: "pointer",
  fontSize: "14px", fontWeight: "600"
};

export default Navbar;
