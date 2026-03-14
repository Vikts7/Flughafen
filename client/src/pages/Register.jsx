// src/pages/Register.jsx
import { useState } from "react";
import api from "../api/api"; // your axios instance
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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const register = async () => {
    try {
      const res = await api.post("/users/register", form);
      alert(`User ${res.data.username} registered successfully!`);
      navigate("/login"); // redirect after registration
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error registering user");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Register</h2>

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
          style={styles.input}
        />
      ))}

      {form.egn && form.egn.length !== 10 && (
        <small style={{ color: "red" }}>EGN must be exactly 10 digits</small>
      )}
      <button style={styles.button} onClick={register}>
        Register
      </button>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "8px",
    backgroundColor: "#4CAF50", // one color background
    color: "#fff", // white text
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "4px",
    border: "none",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    border: "none",
    borderRadius: "4px",
    backgroundColor: "#fff",
    color: "#4CAF50",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default Register;
