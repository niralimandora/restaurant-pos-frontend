import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../utils/axios";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    UserName: "",
    UserRole: "waiter"
  });

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const res = await api.get(`/users/${id}`);
      setForm(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.patch(`/users/${id}`, {
        UserRole: form.UserRole
      });
      navigate("/users");
    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Edit User</h2>

      <p><strong>Username:</strong> {form.UserName}</p>

      <form onSubmit={handleSubmit}>
        <select
          value={form.UserRole}
          onChange={(e) => setForm({ ...form, UserRole: e.target.value })}
        >
          <option value="waiter">Waiter</option>
          <option value="chef">Chef</option>
          <option value="cashier">Cashier</option>
          <option value="manager">Manager</option>
        </select>
        <br/><br/>
        <button type="submit">Update User</button>
      </form>
    </div>
  );
}
