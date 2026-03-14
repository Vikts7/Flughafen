import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/api";

function FlightDetails() {
  const { id } = useParams();

  const [flight, setFlight] = useState(null);
  const [passengers, setPassengers] = useState([]);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  // Modal state
  const [selectedPassenger, setSelectedPassenger] = useState(null);

  useEffect(() => {
    async function fetchFlight() {
      try {
        const res = await api.get(`/flights/${id}`);
        const flightData = res.data;
        setFlight(flightData);

        // Flatten all passengers
        const allPassengers =
          flightData.reservations?.flatMap((r) =>
            r.passengers.map((p) => ({ ...p, reservation: r })),
          ) || [];

        setPassengers(allPassengers);
      } catch (err) {
        console.error(err);
      }
    }

    fetchFlight();
  }, [id]);

  if (!flight) return <p>Loading...</p>;

  const duration =
    new Date(flight.arrivalTime) - new Date(flight.departureTime);
  const hours = Math.floor(duration / 1000 / 60 / 60);
  const minutes = Math.floor((duration / 1000 / 60) % 60);

  const start = (page - 1) * limit;
  const paginatedPassengers = passengers.slice(start, start + limit);
  const totalPages = Math.ceil(passengers.length / limit);

  const noSeats = flight.economyCapacity === 0 && flight.businessCapacity === 0;

  return (
    <div style={{ padding: "30px" }}>
      <h2>
        {flight.fromLocation} → {flight.toLocation}
      </h2>
      <p>Departure: {new Date(flight.departureTime).toLocaleString()}</p>
      <p>
        Duration: {hours}h {minutes}m
      </p>
      <p>
        Aircraft: {flight.aircraftType} ({flight.aircraftNumber})
      </p>
      <p>Pilot: {flight.pilotName}</p>

      <h3>Available Seats</h3>
      <p>Economy: {flight.economyCapacity}</p>
      <p>Business: {flight.businessCapacity}</p>

      <Link to={`/reserve/${flight.id}`}>
        <button disabled={noSeats} style={{ marginTop: "10px" }}>
          Reserve Seats
        </button>
      </Link>

      <h3 style={{ marginTop: "30px" }}>Passengers ({passengers.length})</h3>
      {paginatedPassengers.length === 0 && <p>No passengers yet.</p>}

      {paginatedPassengers.map((p) => (
        <div
          key={p.id}
          style={{ border: "1px solid gray", padding: "5px", marginTop: "5px" }}
        >
          {p.firstName} {p.lastName} — {p.ticketType}{" "}
          <button
            onClick={() => setSelectedPassenger(p)}
            style={{ marginLeft: "10px" }}
          >
            View Details
          </button>
        </div>
      ))}

      {/* Pagination */}
      {passengers.length > limit && (
        <div style={{ marginTop: "20px" }}>
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Prev
          </button>
          <span style={{ margin: "0 10px" }}>
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
          <select
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(1);
            }}
            style={{ marginLeft: "10px" }}
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
        </div>
      )}

      {/* Passenger Details Modal */}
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
              backgroundColor: "black",
              padding: "20px",
              borderRadius: "8px",
              minWidth: "300px",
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
            </p>
            <p>
              {selectedPassenger.reservation?.user?.email ||
                selectedPassenger.reservation?.email}
            </p>
            <button
              onClick={() => setSelectedPassenger(null)}
              style={{ marginTop: "10px" }}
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
