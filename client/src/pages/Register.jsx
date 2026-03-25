import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    email: "",
    firstName: "",
    lastName: "",
    egn: "",
    address: "",
    phone: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const register = async () => {
    try {
      const res = await api.post("/users/register", form);
      alert(`User ${res.data.username} registered successfully!`);
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error registering user");
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #6a11cb, #fc25fc)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(255,255,255,0.1)",
          padding: "50px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          display: "flex",
          flexDirection: "column",
          width: "400px",
        }}
      >
        <h2
          style={{ color: "white", textAlign: "center", marginBottom: "30px" }}
        >
          Register
        </h2>

        {[
          { name: "username", placeholder: "Username" },
          { name: "password", placeholder: "Password", type: "password" },
          { name: "email", placeholder: "Email", type: "email" },
          { name: "firstName", placeholder: "First Name" },
          { name: "lastName", placeholder: "Last Name" },
          { name: "egn", placeholder: "EGN (10 digits)" },
          { name: "address", placeholder: "Address" },
          { name: "phone", placeholder: "Phone" },
        ].map((field) => (
          <input
            key={field.name}
            name={field.name}
            type={field.type || "text"}
            placeholder={field.placeholder}
            value={form[field.name]}
            onChange={handleChange}
            style={{
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "8px",
              border: "none",
              outline: "none",
            }}
          />
        ))}

        {form.egn && !/^\d{10}$/.test(form.egn) && (
          <small style={{ color: "red", marginBottom: "10px" }}>
            EGN must be exactly 10 digits
          </small>
        )}

        <button
          onClick={register}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#0056b3")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#ff006a")}
        >
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;
