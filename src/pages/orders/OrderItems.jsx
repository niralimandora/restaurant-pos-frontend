import { useEffect, useState } from "react"
import { orderItemService } from "../../services/orderItemService"
import { menuItemService } from "../../services/menuItemService"
import { useParams, useNavigate } from "react-router-dom"
import { FaPlus, FaArrowLeft, FaTrash } from "react-icons/fa"
import "../MenuStyles.css"

export default function OrderItems() {
  const { id } = useParams()
  const nav = useNavigate()
  const [items, setItems] = useState([])
  const [menuItems, setMenuItems] = useState([])


  const [selectedMenuId, setSelectedMenuId] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(false)

  const loadData = async () => {

    const rItems = await orderItemService.getByOrder(id)
    if (rItems && !rItems.error) setItems(rItems.data || [])


    const rMenu = await menuItemService.getAll()
    if (rMenu && !rMenu.error) {

      setMenuItems(rMenu.data || [])
    }
  }

  const addItem = async (e) => {
    e.preventDefault()
    if (!selectedMenuId) return

    setLoading(true)
    try {
      await orderItemService.add({
        OrderID: Number(id),
        MenuItemID: Number(selectedMenuId),
        Quantity: Number(quantity)
      })
      setSelectedMenuId("")
      setQuantity(1)
      loadData()
    } catch (err) {
      console.error(err)
      alert("Failed to add item")
    }
    setLoading(false)
  }
  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + (Number(item.Price) * Number(item.Quantity)), 0)
  }

  useEffect(() => {
    loadData()
  }, [id])

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="flex items-center gap-4">
          <button onClick={() => nav("/orders")} className="action-btn" title="Back">
            <FaArrowLeft />
          </button>
          <h2>Order #{id} Details</h2>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <div className="table-container mb-4">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr><td colSpan="5" className="text-center p-4">No items added yet</td></tr>
                ) : items.map(i => (
                  <tr key={i.ItemID || i.OrderItemID}>
                    <td>{i.MenuItemName}</td>
                    <td>${Number(i.Price).toFixed(2)}</td>
                    <td>{i.Quantity}</td>
                    <td>${(Number(i.Price) * i.Quantity).toFixed(2)}</td>

                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-gray-50 font-bold">
                  <td colSpan="3" className="text-right p-4">Total:</td>
                  <td className="p-4">${calculateTotal().toFixed(2)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>


        <div className="w-full md:w-1/3">
          <div className="form-container">
            <h3 className="text-lg font-medium mb-4">Add Item</h3>
            <form onSubmit={addItem}>
              <div className="form-group">
                <label>Menu Item</label>
                <select
                  className="form-control"
                  value={selectedMenuId}
                  onChange={e => setSelectedMenuId(e.target.value)}
                  required
                >
                  <option value="">-- Select Item --</option>
                  {menuItems.map(m => (
                    <option key={m.MenuItemID} value={m.MenuItemID}>
                      {m.MenuItemName} - ${Number(m.MenuItemPrice).toFixed(2)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  min="1"
                  className="form-control"
                  value={quantity}
                  onChange={e => setQuantity(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn-primary w-full justify-center" disabled={loading}>
                <FaPlus /> Add to Order
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
