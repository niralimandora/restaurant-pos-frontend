import React, { useState } from "react";
import { userService } from "../../services/userService";
import { useNavigate } from "react-router-dom";
import "../Tables/tables.css";

export default function UserForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    UserName: "",
    Password: "",
    UserRole: "waiter"
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await userService.create(form);
    navigate("/users");
  };

  return (
    <div className="form-page">
      <h2 className="form-title">Add User</h2>
      <form className="styled-form" onSubmit={handleSubmit}>

        <input
          placeholder="Username"
          value={form.UserName}
          onChange={(e) => setForm({ ...form, UserName: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          value={form.Password}
          onChange={(e) => setForm({ ...form, Password: e.target.value })}
        />

        <select
          value={form.UserRole}
          onChange={(e) => setForm({ ...form, UserRole: e.target.value })}
        >
          <option value="waiter">waiter</option>
          <option value="chef">chef</option>
          <option value="cashier">cashier</option>
        </select>

        <button type="submit" className="btn-primary">Save User</button>
      </form>
    </div>
  );
}
