import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

export default function ReserveFlight() {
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
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        padding: "40px",
        background: "linear-gradient(135deg, #6a11cb, #2575fc)",
        color: "white",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <h2 style={{ fontSize: "2.2rem", marginBottom: "30px" }}>
        ✈️ Reserve Flight
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginBottom: "25px",
            borderRadius: "12px",
            border: "none",
            background: "rgba(0,0,0,0.4)",
            color: "white",
          }}
        />

        <div style={{ display: "grid", gap: "25px" }}>
          {passengers.map((p, idx) => (
            <div
              key={idx}
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
                padding: "25px",
                borderRadius: "20px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.4)";
              }}
            >
              <h4 style={{ marginBottom: "15px", fontSize: "1.2rem" }}>
                Passenger {idx + 1}
              </h4>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "15px",
                }}
              >
                {[
                  "First Name",
                  "Middle Name",
                  "Last Name",
                  "EGN",
                  "Phone",
                  "Nationality",
                ].map((placeholder, i) => {
                  const fields = [
                    "firstName",
                    "middleName",
                    "lastName",
                    "egn",
                    "phone",
                    "nationality",
                  ];

                  return (
                    <input
                      key={i}
                      placeholder={placeholder}
                      onChange={(e) =>
                        handlePassengerChange(idx, fields[i], e.target.value)
                      }
                      style={{
                        padding: "12px",
                        borderRadius: "10px",
                        border: "none",
                        background: "rgba(0,0,0,0.4)",
                        color: "white",
                      }}
                    />
                  );
                })}

                <select
                  onChange={(e) =>
                    handlePassengerChange(idx, "ticketType", e.target.value)
                  }
                  style={{
                    padding: "12px",
                    borderRadius: "10px",
                    border: "none",
                    background: "rgba(0,0,0,0.4)",
                    color: "white",
                    gridColumn: "span 2",
                  }}
                >
                  <option value="economy">Economy</option>
                  <option value="business">Business</option>
                </select>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "30px",
            display: "flex",
            gap: "20px",
          }}
        >
          <button
            type="button"
            onClick={addPassenger}
            style={{
              flex: 1,
              padding: "14px",
              borderRadius: "12px",
              border: "none",
              background: "linear-gradient(135deg, #8e2de2, #4a00e0)",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            + Add Passenger
          </button>

          <button
            type="submit"
            style={{
              flex: 1,
              padding: "14px",
              borderRadius: "12px",
              border: "none",
              background: "linear-gradient(135deg, #00c6ff, #0072ff)",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Reserve
          </button>
        </div>
      </form>
    </div>
  );
}
