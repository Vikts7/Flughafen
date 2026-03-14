import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const navigate = useNavigate();

  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setToken(null);
    setRole(null);
    navigate("/login");
  };

  // Update state if localStorage changes (login/logout in another tab, etc.)
  useEffect(() => {
    const handleStorage = () => {
      setToken(localStorage.getItem("token"));
      setRole(localStorage.getItem("role"));
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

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
    link: {
      color: "white",
      textDecoration: "none",
      fontSize: "16px",
    },
    button: {
      backgroundColor: "#ff4d4d",
      border: "none",
      color: "white",
      padding: "8px 14px",
      cursor: "pointer",
      borderRadius: "4px",
    },
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.left}>
        <Link to="/" style={styles.link}>
          Flights
        </Link>

        {role === "admin" && (
          <Link to="/admin" style={styles.link}>
            Admin Panel
          </Link>
        )}
      </div>

      <div style={styles.right}>
        {!token && (
          <>
            <Link to="/login" style={styles.link}>
              Login
            </Link>
            <Link to="/register" style={styles.link}>
              Register
            </Link>
          </>
        )}

        {token && (
          <>
            <Link to="/reservations" style={styles.link}>
              Reservations
            </Link>
            <button style={styles.button} onClick={logout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
