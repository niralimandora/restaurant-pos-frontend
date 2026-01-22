import { useEffect, useState } from "react"
import { orderItemService } from "../../services/orderItemService"
import "./OrderItemsList.css"

export default function OrderItemsList() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    try {
      const r = await orderItemService.getAll()
      if (r && !r.error) {
        setItems(Array.isArray(r) ? r : (r.data || []))
      }
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
      </div>
    )
  }

  const total = items.reduce((t, i) =>
    t + (i.MenuItemPrice || 0) * (i.Quantity || 0), 0
  )

  return (
    <div className="order-items-container">
      <h2 className="title">Order Items</h2>

      {items.length === 0 ? (
        <div className="empty-box">No order items found</div>
      ) : (
        <div className="table-wrapper">
          <table className="styled-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Subtotal</th>
              </tr>
            </thead>

            <tbody>
              {items.map(x => (
                <tr key={x.OrderItemID}>
                  <td>{x.MenuItemName}</td>
                  <td className="blue">₹{x.MenuItemPrice || 0}</td>
                  <td>{x.Quantity}</td>
                  <td className="bold">₹{(x.MenuItemPrice || 0) * (x.Quantity || 0)}</td>
                </tr>
              ))}

              <tr className="total-row">
                <td colSpan="3" className="text-right">Total:</td>
                <td className="total-green">₹{total}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
