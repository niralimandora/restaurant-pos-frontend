import React, { useEffect, useState } from "react";
import { decodeToken, logout } from "../utils/auth";
import api from "../utils/axios";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    activeOrders: 0,
    freeTables: 0,
    totalItems: 0,
    staffCount: 0
  });

  useEffect(() => {
    const decoded = decodeToken();
    if (!decoded) {
      window.location.href = "/login";
    } else {
      setUser(decoded);
      if (decoded.UserRole === "manager") {
        loadManagerStats();
      }
    }
  }, []);

  const loadManagerStats = async () => {
    try {
      const [ordersRes, tablesRes, itemsRes, usersRes] = await Promise.all([
        api.get("/orders"),
        api.get("/tables"),
        api.get("/menu-items"),
        api.get("/users")
      ]);

      const orders = ordersRes.data.data || [];
      const tables = tablesRes.data.data || [];
      const items = itemsRes.data.data || [];
      const users = usersRes.data.data || [];

      setStats({
        activeOrders: orders.filter(o => o.OrderStatus !== "paid").length,
        freeTables: tables.filter(t => t.TableStatus === "free").length,
        totalItems: items.length,
        staffCount: users.length
      });
    } catch (err) {
      console.log("Error loading stats", err);
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
   <div style={{ padding: 20, fontFamily: "Inter, sans-serif" }}>
  <h2 style={{ fontWeight: 600 }}>Dashboard</h2>

  <div style={{ marginBottom: 20, padding: 12, borderRadius: 8, background: "#f8f9fa", border: "1px solid #eee" }}>
    <p style={{ margin: 0 }}><strong>Welcome:</strong> {user.UserName}</p>
    <p style={{ margin: 0 }}><strong>Role:</strong> {user.UserRole}</p>
    {user.RestaurantID && (
      <p style={{ margin: 0 }}><strong>Restaurant ID:</strong> {user.RestaurantID}</p>
    )}
  </div>

  {user.UserRole === "manager" && (
    <>
      <h3 style={{ marginTop: 20 }}>Overview</h3>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 20 }}>
        <StatsCard title="Active Orders" value={stats.activeOrders} color="#007bff" />
        <StatsCard title="Free Tables" value={stats.freeTables} color="#28a745" />
        <StatsCard title="Menu Items" value={stats.totalItems} color="#ffc107" />
        <StatsCard title="Staff Members" value={stats.staffCount} color="#17a2b8" />
      </div>

      <h3 style={{ marginTop: 30 }}>Quick Actions</h3>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <LinkButton to="/users" label="Manage Users" />
        <LinkButton to="/tables" label="Manage Tables" />
        <LinkButton to="/menu-categories" label="Manage Menu" />
        <LinkButton to="/orders" label="Orders" />
      </div>
    </>
  )}

  <button
    onClick={logout}
    style={{
      marginTop: 40,
      padding: "10px 20px",
      background: "#dc3545",
      color: "#fff",
      border: "none",
      borderRadius: 6,
      cursor: "pointer"
    }}
  >
    Logout
  </button>
</div>

  );
};

const StatsCard = ({ title, value, color }) => (
  <div style={{
    padding: 16,
    borderRadius: 10,
    background: "#fff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    borderLeft: `4px solid ${color}`
  }}>
    <h4 style={{ margin: 0, fontSize: 14, color: "#444" }}>{title}</h4>
    <p style={{ fontSize: 30, margin: "10px 0 0", fontWeight: 600, color: color }}>{value}</p>
  </div>
);


const LinkButton = ({ to, label }) => (
  <Link to={to}>
    <button style={{
      padding: "8px 14px",
      background: "#007bff",
      color: "#fff",
      border: "none",
      borderRadius: 6,
      cursor: "pointer"
    }}>
      {label}
    </button>
  </Link>
);


export default Dashboard;
