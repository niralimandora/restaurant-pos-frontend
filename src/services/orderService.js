import api from "../utils/api"
import axios from "axios"


const getAll = async () => {
  const r = await api.get("/orders")
  return r.data
}

const create = async (data) => {
  const r = await api.post("/orders", data)
  return r.data
}

const updateStatus = async (id, status) => {
  const r = await api.patch(`/orders/${id}`, { OrderStatus: status })
  return r.data
}
const remove = async (id) => {
  const r = await axios.delete(`/orders/${id}`)
  return r.data
}


export const orderService = { getAll, create, updateStatus, remove }
