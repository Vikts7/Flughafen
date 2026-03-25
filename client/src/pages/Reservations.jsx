import React, { useEffect, useState } from "react";
import api from "../api/api";

const Reservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    try {
      const res = await api.get("/reservations", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setReservations(res.data.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load reservations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  if (loading)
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
      <h2 style={{ fontSize: "2rem", marginBottom: "30px" }}>
        My Reservations
      </h2>

      {reservations.length === 0 && <p>You have no reservations yet.</p>}

      <div
        style={{
          display: "grid",
          gap: "20px",
        }}
      >
        {reservations.map((r) => (
          <div
            key={r.id}
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
            }}
          >
            <h3 style={{ fontSize: "1.5rem", marginBottom: "10px" }}>
              {r.Flight?.fromLocation} → {r.Flight.toLocation}
            </h3>
            <p>
              <strong>Departure:</strong>{" "}
              {new Date(r.Flight.departureTime).toLocaleString()}
            </p>
            <p>
              <strong>Arrival:</strong>{" "}
              {new Date(r.Flight.arrivalTime).toLocaleString()}
            </p>

            <div style={{ marginTop: "10px" }}>
              {r.passengers.map((p) => (
                <div
                  key={p.id}
                  style={{
                    borderTop: "1px solid rgba(255,255,255,0.3)",
                    paddingTop: "8px",
                    marginTop: "8px",
                  }}
                >
                  <p style={{ margin: 0 }}>
                    {p.firstName} {p.middleName} {p.lastName}
                  </p>
                  <span
                    style={{
                      color: p.ticketType === "business" ? "gold" : "lightgray",
                      fontWeight: "bold",
                      textTransform: "capitalize",
                    }}
                  >
                    {p.ticketType} Ticket
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reservations;
