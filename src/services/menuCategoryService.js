import api from "../utils/api"

const getAll = async () => {
    const r = await api.get("/menu-categories")
    return r.data
}

const getById = async (id) => {
    const r = await api.get(`/menu-categories/${id}`)
    return r.data
}

const create = async (data) => {
    const r = await api.post("/menu-categories", data)
    return r.data
}

const update = async (id, data) => {
    const r = await api.patch(`/menu-categories/${id}`, data)
    return r.data
}

const remove = async (id) => {
    const r = await api.delete(`/menu-categories/${id}`)
    return r.data
}

export const menuCategoryService = { getAll, getById, create, update, remove }
