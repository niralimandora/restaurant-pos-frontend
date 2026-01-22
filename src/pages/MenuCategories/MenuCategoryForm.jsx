import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { menuCategoryService } from "../../services/menuCategoryService"
import "../MenuStyles.css"

export default function MenuCategoryForm() {
    const { id } = useParams()
    const nav = useNavigate()
    const [formData, setFormData] = useState({
        MenuCategoryName: "",
        MenuCategoryImagePath: ""
    })
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (id) {
            loadCategory()
        }
    }, [id])

    const loadCategory = async () => {
        const r = await menuCategoryService.getById(id)
        if (r && !r.error && r.data) {
            setFormData({
                MenuCategoryName: r.data.MenuCategoryName,
                MenuCategoryImagePath: r.data.MenuCategoryImagePath || ""
            })
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            if (id) {
                await menuCategoryService.update(id, formData)
            } else {
                await menuCategoryService.create(formData)
            }
            nav("/menu-categories")
        } catch (error) {
            console.error(error)
            alert("Error saving category")
        }
        setLoading(false)
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <h2>{id ? "Edit Category" : "New Category"}</h2>
            </div>

            <div className="form-container">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Category Name</label>
                        <input
                            type="text"
                            className="form-control"
                            required
                            value={formData.MenuCategoryName}
                            onChange={e => setFormData({ ...formData, MenuCategoryName: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label>Image Path (Optional)</label>
                        <input
                            type="text"
                            className="form-control"
                            value={formData.MenuCategoryImagePath}
                            onChange={e => setFormData({ ...formData, MenuCategoryImagePath: e.target.value })}
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? "Saving..." : "Save"}
                        </button>
                        <button type="button" className="btn-secondary" onClick={() => nav("/menu-categories")}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
