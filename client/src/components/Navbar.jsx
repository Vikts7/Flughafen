import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));
  const [hoveredLink, setHoveredLink] = useState(null);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setToken(null);
    setRole(null);
    navigate("/login");
  };

  useEffect(() => {
    const handleStorage = () => {
      setToken(localStorage.getItem("token"));
      setRole(localStorage.getItem("role"));
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const gradientBorder = "linear-gradient(to right, #60a5fa, #a78bfa)"; // blue-300 to purple-400

  const styles = {
    navbar: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "60px",
      backgroundColor: "#1e1e1e",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0 30px",
      boxSizing: "border-box",
      zIndex: 1000,
    },
    left: {
      display: "flex",
      gap: "20px",
      alignItems: "center",
    },
    right: {
      display: "flex",
      gap: "20px",
      alignItems: "center",
    },
    link: (name) => ({
      color: "white",
      textDecoration: "none",
      fontSize: "16px",
      padding: "5px 10px",
      borderRadius: hoveredLink === name ? "4px" : "0px",
      border: "2px solid transparent",
      transition: "all 0.2s ease",
      transform: hoveredLink === name ? "scale(1.1)" : "scale(1)",
      borderImageSlice: hoveredLink === name ? 1 : 0,
      borderImageSource: hoveredLink === name ? gradientBorder : "none",
    }),
    button: (hover) => ({
      backgroundColor: "#ff4d4d",
      color: "white",
      padding: "8px 14px",
      cursor: "pointer",
      borderRadius: "4px",
      border: "2px solid transparent",
      transition: "all 0.2s ease",
      transform: hover ? "scale(1.1)" : "scale(1)",
      borderImageSlice: hover ? 1 : 0,
    }),
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.left}>
        <Link
          to="/"
          style={styles.link("flights")}
          onMouseEnter={() => setHoveredLink("flights")}
          onMouseLeave={() => setHoveredLink(null)}
        >
          Flights
        </Link>

        {role === "admin" && (
          <Link
            to="/admin"
            style={styles.link("admin")}
            onMouseEnter={() => setHoveredLink("admin")}
            onMouseLeave={() => setHoveredLink(null)}
          >
            Admin Panel
          </Link>
        )}
      </div>

      <div style={styles.right}>
        {!token && (
          <>
            <Link
              to="/login"
              style={styles.link("login")}
              onMouseEnter={() => setHoveredLink("login")}
              onMouseLeave={() => setHoveredLink(null)}
            >
              Login
            </Link>
            <Link
              to="/register"
              style={styles.link("register")}
              onMouseEnter={() => setHoveredLink("register")}
              onMouseLeave={() => setHoveredLink(null)}
            >
              Register
            </Link>
          </>
        )}

        {token && (
          <>
            <Link
              to="/reservations"
              style={styles.link("reservations")}
              onMouseEnter={() => setHoveredLink("reservations")}
              onMouseLeave={() => setHoveredLink(null)}
            >
              Reservations
            </Link>
            <button
              style={styles.button(hoveredLink === "logout")}
              onMouseEnter={() => setHoveredLink("logout")}
              onMouseLeave={() => setHoveredLink(null)}
              onClick={logout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
