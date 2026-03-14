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
      navigate("/");
    } catch (err) {
      alert(
        "Error adding flight: " + (err.response?.data?.message || err.message),
      );
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h2>Add New Flight ✈️</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "15px",
          maxWidth: "600px",
          margin: "0 auto",
        }}
      >
        <input
          name="fromLocation"
          placeholder="From"
          onChange={handleChange}
          required
        />
        <input
          name="toLocation"
          placeholder="To"
          onChange={handleChange}
          required
        />

        <input
          type="datetime-local"
          name="departureTime"
          onChange={handleChange}
          required
        />
        <input
          type="datetime-local"
          name="arrivalTime"
          onChange={handleChange}
          required
        />

        <input
          name="aircraftType"
          placeholder="Aircraft Type"
          onChange={handleChange}
          required
        />
        <input
          name="aircraftNumber"
          placeholder="Aircraft Number"
          onChange={handleChange}
          required
        />
        <input
          name="pilotName"
          placeholder="Pilot Name"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="economyCapacity"
          placeholder="Economy Seats"
          min={1}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="businessCapacity"
          placeholder="Business Seats"
          min={0}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          style={{
            gridColumn: "span 2",
            padding: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Add Flight
        </button>
      </form>
    </div>
  );
}

export default AdminAddFlight;
