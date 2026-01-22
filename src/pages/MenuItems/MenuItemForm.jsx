import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { menuItemService } from "../../services/menuItemService"
import { menuCategoryService } from "../../services/menuCategoryService"
import "../MenuStyles.css"

export default function MenuItemForm() {
    const { id } = useParams()
    const nav = useNavigate()
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        MenuItemName: "",
        MenuItemPrice: "",
        MenuCategoryID: "",
        MenuItemImagePath: ""
    })

    useEffect(() => {
        loadCategories()
        if (id) {
            loadItem()
        }
    }, [id])

    const loadCategories = async () => {
        const r = await menuCategoryService.getAll()
        if (r && !r.error) setCategories(r.data || [])
    }

    const loadItem = async () => {
        const r = await menuItemService.getById(id)
        if (r && !r.error && r.data) {
            setFormData({
                MenuItemName: r.data.MenuItemName,
                MenuItemPrice: r.data.MenuItemPrice,
                MenuCategoryID: r.data.MenuCategoryID,
                MenuItemImagePath: r.data.MenuItemImagePath || ""
            })
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const dataToSave = {
                ...formData,
                MenuItemPrice: Number(formData.MenuItemPrice),
                MenuCategoryID: Number(formData.MenuCategoryID)
            }

            if (id) {
                await menuItemService.update(id, dataToSave)
            } else {
                await menuItemService.create(dataToSave)
            }
            nav("/menu-items")
        } catch (error) {
            console.error(error)
            alert("Error saving item")
        }
        setLoading(false)
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <h2>{id ? "Edit Item" : "New Item"}</h2>
            </div>

            <div className="form-container">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Item Name</label>
                        <input
                            type="text"
                            className="form-control"
                            required
                            value={formData.MenuItemName}
                            onChange={e => setFormData({ ...formData, MenuItemName: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label>Category</label>
                        <select
                            className="form-control"
                            required
                            value={formData.MenuCategoryID}
                            onChange={e => setFormData({ ...formData, MenuCategoryID: e.target.value })}
                        >
                            <option value="">Select Category</option>
                            {categories.map(c => (
                                <option key={c.MenuCategoryID} value={c.MenuCategoryID}>
                                    {c.MenuCategoryName}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Price ($)</label>
                        <input
                            type="number"
                            step="0.01"
                            className="form-control"
                            required
                            value={formData.MenuItemPrice}
                            onChange={e => setFormData({ ...formData, MenuItemPrice: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label>Image Path (Optional)</label>
                        <input
                            type="text"
                            className="form-control"
                            value={formData.MenuItemImagePath}
                            onChange={e => setFormData({ ...formData, MenuItemImagePath: e.target.value })}
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? "Saving..." : "Save"}
                        </button>
                        <button type="button" className="btn-secondary" onClick={() => nav("/menu-items")}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
