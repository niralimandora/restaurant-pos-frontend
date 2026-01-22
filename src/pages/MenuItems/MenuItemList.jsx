import { useEffect, useState } from "react"
import { menuItemService } from "../../services/menuItemService"
import { useNavigate } from "react-router-dom"
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa"
import "../MenuStyles.css"

export default function MenuItemList() {
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)
    const nav = useNavigate()

    const load = async () => {
        setLoading(true)
        try {
            const r = await menuItemService.getAll()
            if (r && !r.error) setItems(r.data || [])
        } catch (e) {
            console.error(e)
        }
        setLoading(false)
    }

    useEffect(() => {
        load()
    }, [])

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this item?")) {
            await menuItemService.remove(id)
            load()
        }
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <h2>Menu Items</h2>
                <button onClick={() => nav("/menu-items/new")} className="btn-primary">
                    <FaPlus /> ADD ITEM
                </button>
            </div>

            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="5" className="p-4 text-center">Loading...</td></tr>
                        ) : items.length === 0 ? (
                            <tr><td colSpan="5" className="text-center p-4">No items found</td></tr>
                        ) : items.map(i => (
                            <tr key={i.MenuItemID}>
                                <td>{i.MenuItemID}</td>
                                <td>{i.MenuItemName}</td>
                                <td>{i.MenuCategoryName}</td>
                                <td>${Number(i.MenuItemPrice).toFixed(2)}</td>
                                <td>
                                    <button className="action-btn btn-edit" onClick={() => nav(`/menu-items/edit/${i.MenuItemID}`)}>
                                        <FaEdit />
                                    </button>
                                    <button className="action-btn btn-delete" onClick={() => handleDelete(i.MenuItemID)}>
                                        <FaTrash />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
