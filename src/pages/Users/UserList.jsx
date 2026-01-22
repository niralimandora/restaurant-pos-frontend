import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { userService } from "../../services/userService";
import "./Users.css";

const UserList = () => {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    try {
      const res = await userService.getAll();
      setUsers(res.data.data || []);
    } catch (err) {
      console.error("Error loading users", err);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete user?")) return;
    try {
      await userService.remove(id);
      loadUsers();
    } catch (err) {
      console.error("Error deleting user", err);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="page-container">
      <div className="header-row">
        <h2>User Management</h2>
        <Link to="/users/new">
          <button className="btn-primary">+ ADD USER</button>
        </Link>
      </div>
      <div className="table-wrapper">
        <table className="styled-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Role</th>
              <th>Restaurant</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.UserID}>
                <td>{u.UserID}</td>
                <td>{u.UserName}</td>

                <td>
                  <span className="badge badge-green">{u.UserRole}</span>
                </td>

                <td>{u.RestaurantName || `#${u.RestaurantID}`}</td>

                <td>
                  <Link to={`/users/edit/${u.UserID}`} className="edit-link">
                    Edit
                  </Link>

                <span
                    className="delete-link"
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

      {users.length === 0 && (
        <p className="empty-text">No users found</p>
      )}
    </div>
  );
};

export default UserList;
