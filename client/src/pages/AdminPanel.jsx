import { Link } from "react-router-dom";

function AdminPanel() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #6a11cb, #2575fc)",
        color: "white",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "40px" }}>Admin Panel</h1>
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/admin/flights/add">
          <button
            style={{
              padding: "12px 25px",
              fontSize: "1rem",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              color: "#2575fc",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#2575fc";
              e.target.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "rgba(255, 255, 255, 0.8)";
              e.target.style.color = "#2575fc";
            }}
          >
            Add Flight
          </button>
        </Link>
        <Link to="/admin/users">
          <button
            style={{
              padding: "12px 25px",
              fontSize: "1rem",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              color: "#2575fc",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#2575fc";
              e.target.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "rgba(255, 255, 255, 0.8)";
              e.target.style.color = "#2575fc";
            }}
          >
            View Users
          </button>
        </Link>
      </div>
    </div>
  );
}

export default AdminPanel;
