import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function AdminAddFlight() {
  const navigate = useNavigate();
  const [flight, setFlight] = useState({
    fromLocation: "",
    toLocation: "",
    departureTime: "",
    arrivalTime: "",
    aircraftType: "",
    aircraftNumber: "",
    pilotName: "",
    economyCapacity: "",
    businessCapacity: "",
  });

  const handleChange = (e) => {
    setFlight({ ...flight, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const departure = new Date(flight.departureTime);
    const arrival = new Date(flight.arrivalTime);

    if (departure >= arrival) {
      alert("Departure must be before arrival!");
      return;
    }

    if (
      Number(flight.economyCapacity) <= 0 ||
      Number(flight.businessCapacity) < 0
    ) {
      alert("Capacities must be positive numbers!");
      return;
    }

    try {
      await api.post("/flights", {
        ...flight,
        economyCapacity: Number(flight.economyCapacity),
        businessCapacity: Number(flight.businessCapacity),
      });

      alert("Flight added successfully!");
      navigate("/admin");
    } catch (err) {
      alert(
        "Error adding flight: " + (err.response?.data?.message || err.message),
      );
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        padding: "50px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        background: "linear-gradient(135deg, #6a11cb, #2575fc)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h2 style={{ fontSize: "2.5rem", marginBottom: "30px" }}>
        Add New Flight ✈️
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "15px",
          maxWidth: "700px",
          width: "100%",
          backgroundColor: "rgba(255,255,255,0.1)",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        }}
      >
        {[
          { name: "fromLocation", placeholder: "From" },
          { name: "toLocation", placeholder: "To" },
          {
            name: "departureTime",
            type: "datetime-local",
            placeholder: "Departure",
          },
          {
            name: "arrivalTime",
            type: "datetime-local",
            placeholder: "Arrival",
          },
          { name: "aircraftType", placeholder: "Aircraft Type" },
          { name: "aircraftNumber", placeholder: "Aircraft Number" },
          { name: "pilotName", placeholder: "Pilot Name" },
          {
            name: "economyCapacity",
            type: "number",
            placeholder: "Economy Seats",
            min: 1,
          },
          {
            name: "businessCapacity",
            type: "number",
            placeholder: "Business Seats",
            min: 0,
          },
        ].map((field, i) => (
          <input
            key={i}
            name={field.name}
            type={field.type || "text"}
            placeholder={field.placeholder}
            min={field.min}
            onChange={handleChange}
            required
            style={{
              padding: "10px",
              borderRadius: "10px",
              border: "none",
              fontSize: "1rem",
            }}
          />
        ))}

        <button
          type="submit"
          style={{
            gridColumn: "span 2",
            padding: "12px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "1rem",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#0056b3")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#007bff")}
        >
          Add Flight
        </button>
      </form>
    </div>
  );
}

export default AdminAddFlight;
