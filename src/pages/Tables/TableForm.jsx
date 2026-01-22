import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../utils/api";
import "./tables.css";

const TableForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [form, setForm] = useState({
    TableNumber: "",
    Capacity: "",
    TableStatus: "free"
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send with TableCapacity field name that API expects
      const dataToSend = {
        TableNumber: form.TableNumber,
        TableCapacity: parseInt(form.Capacity),
        TableStatus: form.TableStatus
      };
      
      if (isEdit) {
        await api.patch(`/tables/${id}`, dataToSend);
      } else {
        await api.post("/tables", dataToSend);
      }
      navigate("/tables");
    } catch (err) {
      console.error("Error saving table", err);
      alert("Error saving table. Check console for details.");
    }
  };

  const loadTable = async () => {
    const res = await api.get(`/tables/${id}`);
    const data = res.data.data;
    setForm({
      TableNumber: data.TableNumber,
      Capacity: data.Capacity || data.TableCapacity,
      TableStatus: data.TableStatus
    });
  };

  useEffect(() => {
    if (isEdit) loadTable();
  }, []);

  return (
    <div className="form-page">
      <h2 className="form-title">{isEdit ? "Edit Table" : "Add Table"}</h2>

      <form onSubmit={handleSubmit} className="styled-form">
        <input
          type="number"
          placeholder="Table Number"
          value={form.TableNumber}
          onChange={(e) => setForm({ ...form, TableNumber: e.target.value })}
          required
        />

        <input
          type="number"
          placeholder="Capacity"
          value={form.Capacity}
          onChange={(e) => setForm({ ...form, Capacity: e.target.value })}
          required
        />

        <select
          value={form.TableStatus}
          onChange={(e) => setForm({ ...form, TableStatus: e.target.value })}
        >
          <option value="free">free</option>
          <option value="occupied">occupied</option>
        </select>

        <button type="submit" className="btn-primary">
          {isEdit ? "Update" : "Save"}
        </button>
      </form>
    </div>
  );
};

export default TableForm;
