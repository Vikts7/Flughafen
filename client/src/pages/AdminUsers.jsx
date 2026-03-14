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

  // Load users whenever page, limit, or filters change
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

  // Handle search: reset page to 1 so filters are applied from first page
  const handleSearch = () => setPage(1);

  return (
    <div style={{ padding: "30px" }}>
      <h2>All Users</h2>

      {/* FILTERS */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <input
          placeholder="Email"
          value={emailFilter}
          onChange={(e) => setEmailFilter(e.target.value)}
        />
        <input
          placeholder="Username"
          value={usernameFilter}
          onChange={(e) => setUsernameFilter(e.target.value)}
        />
        <input
          placeholder="First Name"
          value={firstNameFilter}
          onChange={(e) => setFirstNameFilter(e.target.value)}
        />
        <input
          placeholder="Last Name"
          value={lastNameFilter}
          onChange={(e) => setLastNameFilter(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {/* PAGE SIZE */}
      <div style={{ marginBottom: "20px" }}>
        <label>Results per page: </label>
        <select
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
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
        users.map((user) => (
          <div
            key={user.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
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
        ))
      )}

      {/* PAGINATION */}
      <div style={{ marginTop: "20px" }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>Page {page}</span>
        <button
          disabled={page === totalPages || totalPages === 0}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default AdminUsers;
