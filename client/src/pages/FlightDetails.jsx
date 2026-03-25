import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/api";

function FlightDetails() {
  const { id } = useParams();

  const [flight, setFlight] = useState(null);
  const [passengers, setPassengers] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;
  const [selectedPassenger, setSelectedPassenger] = useState(null);

  useEffect(() => {
    async function fetchFlight() {
      try {
        const res = await api.get(`/flights/${id}`);
        const flightData = res.data;
        setFlight(flightData);

        if (isLoggedIn) {
          const allPassengers =
            flightData.reservations?.flatMap((r) =>
              r.passengers.map((p) => ({ ...p, reservation: r })),
            ) || [];
          setPassengers(allPassengers);
        }
      } catch (err) {
        console.error(err);
      }
    }
    fetchFlight();
  }, [id, isLoggedIn]);

  if (!flight)
    return (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #6a11cb, #2575fc)",
          color: "white",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        }}
      >
        <p>Loading...</p>
      </div>
    );

  const duration =
    new Date(flight.arrivalTime) - new Date(flight.departureTime);
  const hours = Math.floor(duration / 1000 / 60 / 60);
  const minutes = Math.floor((duration / 1000 / 60) % 60);
  const start = (page - 1) * limit;
  const paginatedPassengers = passengers.slice(start, start + limit);
  const totalPages = Math.ceil(passengers.length / limit);
  const noSeats = flight.economyCapacity === 0 && flight.businessCapacity === 0;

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
      {/* Flight Info */}
      <div
        style={{
          backgroundColor: "rgba(255,255,255,0.1)",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          maxWidth: "600px",
        }}
      >
        <h2>
          {flight.fromLocation} → {flight.toLocation}
        </h2>
        <p>
          <strong>Departure:</strong>{" "}
          {new Date(flight.departureTime).toLocaleString()}
        </p>
        <p>
          <strong>Duration:</strong> {hours}h {minutes}m
        </p>
        <p>
          <strong>Aircraft:</strong> {flight.aircraftType} (
          {flight.aircraftNumber})
        </p>
        <p>
          <strong>Pilot:</strong> {flight.pilotName}
        </p>
        <h3>Available Seats</h3>
        <p>Economy: {flight.economyCapacity}</p>
        <p>Business: {flight.businessCapacity}</p>
        <Link to={`/reserve/${flight.id}`}>
          <button
            disabled={noSeats}
            style={{
              marginTop: "10px",
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: noSeats ? "gray" : "#007bff",
              color: "white",
              cursor: noSeats ? "not-allowed" : "pointer",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => {
              if (!noSeats) e.target.style.backgroundColor = "#0056b3";
            }}
            onMouseLeave={(e) => {
              if (!noSeats) e.target.style.backgroundColor = "#007bff";
            }}
          >
            Reserve Seats
          </button>
        </Link>
      </div>

      {/* Passengers */}
      {isLoggedIn && (
        <div style={{ marginTop: "40px" }}>
          <h3>Passengers ({passengers.length})</h3>
          {paginatedPassengers.length === 0 && <p>No passengers yet.</p>}

          <div style={{ display: "grid", gap: "15px" }}>
            {paginatedPassengers.map((p) => (
              <div
                key={p.id}
                style={{
                  backgroundColor: "rgba(255,255,255,0.1)",
                  padding: "15px",
                  borderRadius: "15px",
                  display: "flex",
                  alignItems: "center",
                  gap: "20px", // space between name and button
                  boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0,0,0,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 5px 15px rgba(0,0,0,0.2)";
                }}
              >
                <span>
                  {p.firstName} {p.lastName} —{" "}
                  <strong
                    style={{
                      color: p.ticketType === "business" ? "gold" : "lightgray",
                    }}
                  >
                    {p.ticketType}
                  </strong>
                </span>
                <button
                  onClick={() => setSelectedPassenger(p)}
                  style={{
                    padding: "5px 10px",
                    borderRadius: "5px",
                    border: "none",
                    backgroundColor: "#007bff",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  View Details
                </button>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {passengers.length > limit && (
            <div
              style={{
                marginTop: "20px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                style={{
                  padding: "5px 10px",
                  borderRadius: "5px",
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
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                style={{
                  padding: "5px 10px",
                  borderRadius: "5px",
                  border: "none",
                  backgroundColor: page === totalPages ? "gray" : "#007bff",
                  color: "white",
                  cursor: page === totalPages ? "not-allowed" : "pointer",
                }}
              >
                Next
              </button>
              <select
                value={limit}
                onChange={(e) => {
                  setLimit(Number(e.target.value));
                  setPage(1);
                }}
                style={{
                  marginLeft: "10px",
                  padding: "5px",
                  borderRadius: "5px",
                  border: "none",
                }}
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </div>
          )}
        </div>
      )}

      {/* Passenger Modal */}
      {selectedPassenger && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
          onClick={() => setSelectedPassenger(null)}
        >
          <div
            style={{
              backgroundColor: "#111",
              padding: "30px",
              borderRadius: "15px",
              minWidth: "300px",
              color: "white",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Passenger Details</h3>
            <p>
              <strong>Name:</strong> {selectedPassenger.firstName}{" "}
              {selectedPassenger.middleName} {selectedPassenger.lastName}
            </p>
            <p>
              <strong>EGN:</strong> {selectedPassenger.egn}
            </p>
            <p>
              <strong>Phone:</strong> {selectedPassenger.phone}
            </p>
            <p>
              <strong>Nationality:</strong> {selectedPassenger.nationality}
            </p>
            <p>
              <strong>Ticket Type:</strong> {selectedPassenger.ticketType}
            </p>
            <p>
              <strong>Reserved by:</strong>{" "}
              {selectedPassenger.reservation?.user?.email ||
                selectedPassenger.reservation?.email}
            </p>
            <button
              onClick={() => setSelectedPassenger(null)}
              style={{
                marginTop: "15px",
                padding: "8px 15px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#007bff",
                color: "white",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default FlightDetails;
