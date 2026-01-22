import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axios";

export default function AddUser() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    UserName: "",
    Password: "",
    UserRole: "waiter"
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/users", form);
      navigate("/users");
    } catch (err) {
      console.log(err);
      alert("User creation failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Add User</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          required
          value={form.UserName}
          onChange={(e) => setForm({ ...form, UserName: e.target.value })}
        /> <br /><br />

        <input
          type="password"
          placeholder="Password"
          required
          value={form.Password}
          onChange={(e) => setForm({ ...form, Password: e.target.value })}
        /> <br /><br />

        <select
          value={form.UserRole}
          onChange={(e) => setForm({ ...form, UserRole: e.target.value })}
        >
          <option value="waiter">Waiter</option>
          <option value="chef">Chef</option>
          <option value="cashier">Cashier</option>
        </select><br /><br />

        <button type="submit">Save User</button>
      </form>
    </div>
  );
}
