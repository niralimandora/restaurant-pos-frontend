import { useEffect, useState } from "react"
import { menuCategoryService } from "../../services/menuCategoryService"
import { useNavigate } from "react-router-dom"
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa"
import "../MenuStyles.css"

export default function MenuCategoryList() {
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const nav = useNavigate()

    const load = async () => {
        setLoading(true)
        try {
            const r = await menuCategoryService.getAll()
            if (r && !r.error) setCategories(r.data || [])
        } catch (e) {
            console.error(e)
        }
        setLoading(false)
    }

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this category?")) {
            await menuCategoryService.remove(id)
            load()
        }
    }

    useEffect(() => {
        load()
    }, [])

    if (loading) return <div className="p-4">Loading...</div>

    return (
        <div className="page-container">
            <div className="page-header">
                <h2>Menu Categories</h2>
                <button onClick={() => nav("/menu-categories/new")} className="btn-primary">
                    <FaPlus /> ADD CATEGORY
                </button>
            </div>

            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Restaurant</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.length === 0 ? (
                            <tr><td colSpan="4" className="text-center p-4">No categories found</td></tr>
                        ) : categories.map(c => (
                            <tr key={c.MenuCategoryID}>
                                <td>{c.MenuCategoryID}</td>
                                <td>{c.MenuCategoryName}</td>
                                <td>{c.RestaurantName}</td>
                                <td>
                                    <button className="action-btn btn-edit" onClick={() => nav(`/menu-categories/edit/${c.MenuCategoryID}`)}>
                                        <FaEdit />
                                    </button>
                                    <button className="action-btn btn-delete" onClick={() => handleDelete(c.MenuCategoryID)}>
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
