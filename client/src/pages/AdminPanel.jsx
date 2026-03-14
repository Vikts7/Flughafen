import { Link } from "react-router-dom";

function AdminPanel() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Admin Panel</h1>
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <Link to="/admin/flights/add">
          <button>Add Flight</button>
        </Link>
        <Link to="/admin/users">
          <button>View Users</button>
        </Link>
      </div>
    </div>
  );
}

export default AdminPanel;
