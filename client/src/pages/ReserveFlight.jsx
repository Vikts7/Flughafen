import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import { useEffect } from "react";

function ReserveFlight() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const { id } = useParams();

  useEffect(() => {
    if (!token) {
      alert("You must be logged in to reserve a flight!");
      navigate("/login");
    }
  }, [token, navigate]);

  const [email, setEmail] = useState("");

  const [passengers, setPassengers] = useState([
    {
      firstName: "",
      middleName: "",
      lastName: "",
      egn: "",
      phone: "",
      nationality: "",
      ticketType: "economy",
    },
  ]);

  const handlePassengerChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const addPassenger = () => {
    setPassengers([
      ...passengers,
      {
        firstName: "",
        middleName: "",
        lastName: "",
        egn: "",
        phone: "",
        nationality: "",
        ticketType: "economy",
      },
    ]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post(`/reservations/${id}`, {
        email,
        passengers,
      });

      alert("Reservation successful");
      navigate(`/flights/${id}`);
    } catch (err) {
      console.error(err);

      if (err.response?.data?.errors) {
        alert(err.response.data.errors.join("\n"));
      } else if (err.response?.data?.message) {
        alert(err.response.data.message);
      } else {
        alert("Reservation failed");
      }
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Reserve Flight</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {passengers.map((p, idx) => (
          <div key={idx} style={{ border: "1px solid gray", margin: "10px" }}>
            <h4>Passenger {idx + 1}</h4>

            <input
              placeholder="First Name"
              onChange={(e) =>
                handlePassengerChange(idx, "firstName", e.target.value)
              }
            />

            <input
              placeholder="Middle Name"
              onChange={(e) =>
                handlePassengerChange(idx, "middleName", e.target.value)
              }
            />

            <input
              placeholder="Last Name"
              onChange={(e) =>
                handlePassengerChange(idx, "lastName", e.target.value)
              }
            />

            <input
              placeholder="EGN"
              onChange={(e) =>
                handlePassengerChange(idx, "egn", e.target.value)
              }
            />

            <input
              placeholder="Phone"
              onChange={(e) =>
                handlePassengerChange(idx, "phone", e.target.value)
              }
            />

            <input
              placeholder="Nationality"
              onChange={(e) =>
                handlePassengerChange(idx, "nationality", e.target.value)
              }
            />

            <select
              onChange={(e) =>
                handlePassengerChange(idx, "ticketType", e.target.value)
              }
            >
              <option value="economy">Economy</option>
              <option value="business">Business</option>
            </select>
          </div>
        ))}

        <button type="button" onClick={addPassenger}>
          Add Passenger
        </button>

        <button type="submit">Reserve</button>
      </form>
    </div>
  );
}

export default ReserveFlight;
