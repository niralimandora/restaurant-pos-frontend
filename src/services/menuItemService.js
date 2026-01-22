import api from "../utils/api"

const getAll = async () => {
    const r = await api.get("/menu-items")
    return r.data
}

const getById = async (id) => {
    const r = await api.get(`/menu-items/${id}`)
    return r.data
}

const create = async (data) => {
    const r = await api.post("/menu-items", data)
    return r.data
}

const update = async (id, data) => {
    const r = await api.patch(`/menu-items/${id}`, data)
    return r.data
}

const remove = async (id) => {
    const r = await api.delete(`/menu-items/${id}`)
    return r.data
}

const getByCategory = async (categoryId) => {
    const r = await api.get(`/menu-items/category/${categoryId}`)
    return r.data
}

export const menuItemService = { getAll, getById, create, update, remove, getByCategory }
