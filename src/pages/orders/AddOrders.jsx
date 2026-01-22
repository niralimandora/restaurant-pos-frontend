import { useEffect, useState } from "react"
import { orderService } from "../../services/orderService"
import { tableService } from "../../services/tableService"
import { useNavigate } from "react-router-dom"
import "../MenuStyles.css"

export default function AddOrder() {
  const [tables, setTables] = useState([])
  const [selectedTable, setSelectedTable] = useState("")
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  useEffect(() => {
    loadTables()
  }, [])

  const loadTables = async () => {
    try {
      const r = await tableService.getAll()
      if (r && !r.error) setTables(r.data || [])
    } catch (e) {
      console.error(e)
    }
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!selectedTable) return alert("Please select a table")

    setLoading(true)
    try {
      const newOrder = await orderService.create({
        TableID: Number(selectedTable),
        OrderStatus: "pending"
      })

      if (newOrder && !newOrder.error) {
        const orderId = newOrder.data?.OrderID || newOrder.data?.id
        if (orderId) {
          nav(`/orders/${orderId}/items`)
        } else {
          nav("/orders")
        }
      } else {
        alert("Failed to create order: " + (newOrder?.message || "Unknown error"))
      }
    } catch (err) {
      console.error(err)
      alert("Error creating order")
    }
    setLoading(false)
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>New Order</h2>
      </div>

      <div className="form-container">
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label>Select Table</label>
            <select
              className="form-control"
              value={selectedTable}
              onChange={e => setSelectedTable(e.target.value)}
              required
            >
              <option value="">-- Choose a Table --</option>
              {tables.map(t => (
                <option key={t.TableID} value={t.TableID} disabled={t.TableStatus !== 'free'}>
                  Table {t.TableNumber} ({t.TableStatus} - Cap: {t.Capacity || t.TableCapacity})
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Creating..." : "Create Order"}
            </button>
            <button type="button" className="btn-secondary" onClick={() => nav("/orders")}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
