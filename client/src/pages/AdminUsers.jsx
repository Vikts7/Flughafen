import { useState, useEffect } from "react";
import api from "../api/api";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  // Filters
  const [emailFilter, setEmailFilter] = useState("");
  const [usernameFilter, setUsernameFilter] = useState("");
  const [firstNameFilter, setFirstNameFilter] = useState("");
  const [lastNameFilter, setLastNameFilter] = useState("");

  useEffect(() => {
    const query = new URLSearchParams({
      page,
      limit,
      email: emailFilter,
      username: usernameFilter,
      firstName: firstNameFilter,
      lastName: lastNameFilter,
    }).toString();

    api
      .get(`/users?${query}`)
      .then((res) => {
        setUsers(res.data.data);
        setTotalPages(Math.ceil(res.data.total / limit));
      })
      .catch((err) => console.error("Error loading users:", err));
  }, [
    page,
    limit,
    emailFilter,
    usernameFilter,
    firstNameFilter,
    lastNameFilter,
  ]);

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        padding: "50px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        background: "linear-gradient(135deg, #6a11cb, #2575fc)",
        color: "white",
      }}
    >
      <h2 style={{ fontSize: "2rem", marginBottom: "30px" }}>All Users</h2>

      {/* FILTERS */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "20px",
        }}
      >
        {[
          {
            value: emailFilter,
            setter: setEmailFilter,
            placeholder: "Email",
          },
          {
            value: usernameFilter,
            setter: setUsernameFilter,
            placeholder: "Username",
          },
          {
            value: firstNameFilter,
            setter: setFirstNameFilter,
            placeholder: "First Name",
          },
          {
            value: lastNameFilter,
            setter: setLastNameFilter,
            placeholder: "Last Name",
          },
        ].map((f, i) => (
          <input
            key={i}
            placeholder={f.placeholder}
            value={f.value}
            onChange={(e) => f.setter(e.target.value)}
            style={{
              padding: "8px",
              borderRadius: "8px",
              border: "none",
              flex: "1 1 150px",
            }}
          />
        ))}
        <button
          onClick={() => setPage(1)}
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#0056b3")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#007bff")}
        >
          Search
        </button>
      </div>

      {/* PAGE SIZE */}
      <div style={{ marginBottom: "20px" }}>
        <label>Results per page: </label>
        <select
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
          style={{ padding: "5px 10px", borderRadius: "8px", border: "none" }}
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>
      </div>

      {/* USERS LIST */}
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <div style={{ display: "grid", gap: "15px" }}>
          {users.map((user) => (
            <div
              key={user.id}
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                padding: "15px",
                borderRadius: "15px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              }}
            >
              <p>
                <strong>Username:</strong> {user.username}
              </p>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Name:</strong> {user.firstName} {user.lastName}
              </p>
              <p>
                <strong>Role:</strong> {user.role}
              </p>
              <p>
                <strong>EGN:</strong> {user.egn}
              </p>
              <p>
                <strong>Address:</strong> {user.address}
              </p>
              <p>
                <strong>Phone:</strong> {user.phone}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* PAGINATION */}
      <div
        style={{
          marginTop: "30px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          style={{
            padding: "8px 12px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: page === 1 ? "gray" : "#007bff",
            color: "white",
            cursor: page === 1 ? "not-allowed" : "pointer",
          }}
        >
          Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page === totalPages || totalPages === 0}
          onClick={() => setPage(page + 1)}
          style={{
            padding: "8px 12px",
            borderRadius: "8px",
            border: "none",
            backgroundColor:
              page === totalPages || totalPages === 0 ? "gray" : "#007bff",
            color: "white",
            cursor:
              page === totalPages || totalPages === 0
                ? "not-allowed"
                : "pointer",
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default AdminUsers;
