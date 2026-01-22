import React, { useState } from "react";
import api from "../utils/api";

const Register = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "manager",
    restaurantId: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await api.post("/users/signup", {
        UserName: form.username,
        Password: form.password,
        UserRole: form.role,
        RestaurantID: form.restaurantId ? Number(form.restaurantId) : null,
      });

      if (!res.data.error) {
        setMessage("User registered successfully!");
      } else {
        setMessage(res.data.message);
      }
    } catch (err) {
      console.error("Registration error:", err);
      setMessage(err.response?.data?.message || err.message || "Registration failed");
    }
  };

  return (
    <div style={{ width: 300, margin: "50px auto" }}>
      <h2>Register</h2>
      {message && <p>{message}</p>}

      <form onSubmit={handleRegister}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
          style={{ width: "100%", marginBottom: 10 }}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={{ width: "100%", marginBottom: 10 }}
        />

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: 10 }}
        >
          <option value="manager">manager</option>
          <option value="waiter">waiter</option>
          <option value="chef">chef</option>
          <option value="cashier">cashier</option>
          <option value="admin">admin</option>
        </select>

        <input
          type="number"
          name="restaurantId"
          placeholder="Restaurant ID (optional)"
          value={form.restaurantId}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: 10 }}
        />

        <button type="submit" style={{ width: "100%" }}>Register</button>
      </form>

      <p>
        Already have an account? <a href="/login">Login</a>
      </p>
    </div>
  );
};

export default Register;
