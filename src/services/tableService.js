import api from "../utils/api"

const getAll = async () => {
    const r = await api.get("/tables")
    return r.data
}

const getById = async (id) => {
    const r = await api.get(`/tables/${id}`)
    return r.data
}

const create = async (data) => {
    const r = await api.post("/tables", data)
    return r.data
}

const update = async (id, data) => {
    const r = await api.patch(`/tables/${id}`, data)
    return r.data
}

const remove = async (id) => {
    const r = await api.delete(`/tables/${id}`)
    return r.data
}

export const tableService = { getAll, getById, create, update, remove }
