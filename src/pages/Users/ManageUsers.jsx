import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../utils/axios";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data.data || []);
    } catch (err) {
      console.log("Error fetching users", err);
    }
  };
const deleteUser = async (id) => {
  if (!window.confirm("Delete this user?")) return;
  try {
    const res = await api.delete(`/users/${id}`);
    loadUsers();
  } catch (err) {
    console.log(err);
    alert("Delete failed");
  }
};

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>User Management</h2>

      <Link to="/users/new">
        <button style={{ marginBottom: 10 }}>+ Add User</button>
      </Link>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.UserID}>
              <td>{u.UserID}</td>
              <td>{u.UserName}</td>
              <td>{u.UserRole}</td>
              <td>
  <Link to={`/users/edit/${u.UserID}`}>Edit</Link> &nbsp;
  <span
    style={{ color: "red", cursor: "pointer" }}
    onClick={() => deleteUser(u.UserID)}
  >
    Delete
  </span>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageUsers;
