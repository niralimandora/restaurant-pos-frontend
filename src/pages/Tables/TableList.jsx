import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../utils/api";
import "./tables.css";

const TableList = () => {
  const [tables, setTables] = useState([]);

  const loadTables = async () => {
    try {
      const res = await api.get("/tables");
      console.log("Tables data:", res.data.data);
      const tables = res.data.data || [];
      console.log("First table:", tables[0]);
      setTables(tables);
    } catch (err) {
      console.error("Error loading tables", err);
    }
  };

 const deleteTable = async (id) => {
  if (!window.confirm("Delete table?")) return;
  try {
    const res = await api.delete(`/tables/${id}`);
    console.log("Delete response:", res.data);
    loadTables();
  } catch (err) {
    console.error("Error deleting table", err.response?.data || err);
  }
};

  useEffect(() => {
    loadTables();
  }, []);

  return (
    <div className="page-container">
      <div className="header-row">
        <h2>Tables Management</h2>
        <Link to="/tables/new">
          <button className="btn-primary">+ ADD TABLE</button>
        </Link>
      </div>

      <div className="table-wrapper">
        <table className="styled-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Table Number</th>
              <th>Capacity</th>
              <th>Status</th>
              <th>Restaurant</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tables.map((t) => (
              <tr key={t.TableID}>
                <td>{t.TableID}</td>
                <td>{t.TableNumber}</td>
                <td>{t.Capacity || t.TableCapacity || "N/A"}</td>
                <td>
                  <span
                    className={`badge ${
                      t.TableStatus === "free" ? "badge-green" : "badge-red"
                    }`}
                  >
                    {t.TableStatus}
                  </span>
                </td>
                <td>{t.RestaurantName || `#${t.RestaurantID}`}</td>

                <td>
                  <Link to={`/tables/edit/${t.TableID}`} className="edit-link">
                    Edit
                  </Link>
                  <span
                    className="delete-link"
                    onClick={() => deleteTable(t.TableID)}
                  >
                    Delete
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {tables.length === 0 && (
        <p className="empty-text">No tables found</p>
      )}
    </div>
  );
};

export default TableList;
