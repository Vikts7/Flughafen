import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import planeImage from "../images/plane.jpg";

function Flights() {
  const [flights, setFlights] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  // Fetch flights whenever page, limit, from, or to changes
  useEffect(() => {
    api
      .get(`/flights?page=${page}&limit=${limit}&from=${from}&to=${to}`)
      .then((res) => {
        setFlights(res.data.data);
        setTotalPages(Math.ceil(res.data.total / limit));
      })
      .catch((err) => console.error("Error loading flights:", err));
  }, [page, limit, from, to]);

  // Handle search by resetting page to 1
  const handleSearch = () => {
    setPage(1);
  };
  const token = localStorage.getItem("token");
  return (
    <div
      style={{
        padding: "30px",
        backgroundColor: "skyblue",
        minHeight: "100vh",
        minWidth: "100vw",
      }}
    >
      <h1>Flights</h1>

      {/* FILTER */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <input
          placeholder="From"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          style={{
            padding: "8px",
            backgroundColor: "white", // White background
            color: "black", // Black text
            border: "1px solid gray",
            borderRadius: "5px",
          }}
        />

        <input
          placeholder="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          style={{
            padding: "8px",
            backgroundColor: "white", // White background
            color: "black", // Black text
            border: "1px solid gray",
            borderRadius: "5px",
          }}
        />

        <button
          onClick={handleSearch}
          style={{
            padding: "8px 12px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "#333",
            color: "white",
            cursor: "pointer",
          }}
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
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>
      </div>

      {/* FLIGHTS LIST */}
      <div style={{ display: "grid", gap: "20px" }}>
        {flights.length === 0 ? (
          <p>No flights found.</p>
        ) : (
          flights.map((f) => (
            <div
              key={f.id}
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                backgroundImage: `url(${planeImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                color: "#fff",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <h3>
                {f.fromLocation} → {f.toLocation}
              </h3>
              <p>Departure: {new Date(f.departureTime).toLocaleString()}</p>
              <p>Aircraft: {f.aircraftType}</p>
              <Link to={`/flights/${f.id}`}>View Details</Link>
              <br />
              {token && <Link to={`/reserve/${f.id}`}>Reserve</Link>}
            </div>
          ))
        )}
      </div>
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

export default Flights;
