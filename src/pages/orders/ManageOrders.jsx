import React, { useEffect, useState } from "react";
import api from "../../utils/axios";
import { decodeToken } from "../../utils/auth";
import { orderService } from "../../services/orderService"


const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const user = decodeToken();

  const loadOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data?.data || []);
    } catch (err) {
      console.log("Error loading orders", err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/orders/${id}`, { OrderStatus: status });
      loadOrders();
    } catch (err) {
      alert("Update failed");
      console.log(err);
    }
  };

  const deleteOrder = async (id) => {
  if (!window.confirm("Delete order?")) return
  try {
    await orderService.remove(id)
    loadOrders()
  } catch (err) {
    alert("Delete failed")
  }
}


  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Order Management</h2>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Table</th>
            <th>Status</th>
            <th>Total Amount</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((o) => (
            <tr key={o.OrderID}>
              <td>{o.OrderID}</td>
              <td>Table {o.TableNumber}</td>
              <td>
                <span style={{
                  padding: "4px 8px",
                  backgroundColor:
                    o.OrderStatus === "paid" ? "green" :
                      o.OrderStatus === "served" ? "blue" :
                        o.OrderStatus === "preparing" ? "orange" : "#ccc",
                  color: "white",
                  borderRadius: 5
                }}>
                  {o.OrderStatus}
                </span>
              </td>
              <td>₹{o.TotalAmount}</td>
              <td>{new Date(o.CreatedAt).toLocaleString()}</td>

              <td>
                {user.UserRole === "chef" && (
                  <>
                    {o.OrderStatus === "pending" && (
                      <button onClick={() => updateStatus(o.OrderID, "preparing")}>
                        Start Preparing
                      </button>
                    )}
                    {o.OrderStatus === "preparing" && (
                      <button onClick={() => updateStatus(o.OrderID, "served")}>
                        Mark Served
                      </button>
                    )}
                  </>
                )}

                {user.UserRole === "cashier" && (
                  <>
                    {o.OrderStatus === "served" && (
                      <button onClick={() => updateStatus(o.OrderID, "paid")}>
                        Mark Paid
                      </button>
                    )}
                  </>
                )}

                {user.UserRole === "manager" && (
                  <>
                    {o.OrderStatus !== "paid" && (
                      <button onClick={() => updateStatus(o.OrderID, "paid")}>
                        Force Paid
                      </button>
                    )}
                  </>
                )}
                {user.UserRole === "manager" && (
  <button onClick={() => deleteOrder(o.OrderID)} style={{ background: "red", color: "white", marginLeft: 10 }}>
    Delete
  </button>
)}

                {user.UserRole === "waiter" && <span>View Only</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {orders.length === 0 && <p>No orders found</p>}
    </div>
  );
};

export default ManageOrders;
