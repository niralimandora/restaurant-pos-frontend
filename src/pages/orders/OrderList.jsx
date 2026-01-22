import { useEffect, useState } from "react"
import { orderService } from "../../services/orderService"
import { useAuth } from "../../context/AuthContext"
import { useNavigate } from "react-router-dom"
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa"
import "./OrderList.css"

export default function OrderList() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const nav = useNavigate()

  const load = async () => {
    setLoading(true)
    try {
      const r = await orderService.getAll()
      if (r && !r.error) setOrders(r.data || [])
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  const update = async (id, status) => {
    if (window.confirm(`Are you sure you want to mark order #${id} as ${status}?`)) {
      await orderService.updateStatus(id, status)
      load()
    }
  }

  const formatCurrency = (amount) => {
    
    return `$${Number(amount).toFixed(2)}`;
  }
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleString('en-GB', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
      hour12: false
    }).replace(',', '');
  }

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {

      alert("Delete functionality to be implemented")
    }
  }

  useEffect(() => {
    load()
  }, [])

  if (loading) return <div className="p-4">Loading...</div>

  return (
    <div className="order-list-container">
      <div className="order-list-header">
        <h2>Orders Management</h2>
        {(user.UserRole === "manager" || user.UserRole === "waiter" || user.UserRole === "admin") && (
          <button onClick={() => nav("/orders/new")} className="add-order-btn">
            <FaPlus /> ADD ORDER
          </button>
        )}
      </div>

      <div className="order-table-container">
        <table className="order-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Table</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr><td colSpan="6" className="no-orders">No orders found</td></tr>
            ) : orders.map(o => (
              <tr key={o.OrderID}>
                <td>{o.OrderID}</td>
                <td>{o.TableNumber}</td>
                <td>{formatCurrency(o.TotalAmount)}</td>
                <td>
                  <span className={`status-badge status-${o.OrderStatus}`}>
                    {o.OrderStatus}
                  </span>
                </td>
                <td>{formatDate(o.CreatedAt)}</td>
                <td>
                  <button className="action-btn btn-edit" title="View/Edit" onClick={() => nav(`/orders/${o.OrderID}/items`)}>
                    <FaEdit />
                  </button>

                  {(user.UserRole === "manager" || user.UserRole === "admin") && (
                    <button className="action-btn btn-delete" title="Delete" onClick={() => handleDelete(o.OrderID)}>
                      <FaTrash />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
