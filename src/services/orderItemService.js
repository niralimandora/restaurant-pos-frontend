import api from "../utils/api"

const getByOrder = async (orderId) => {
  const r = await api.get(`/order-items/order/${orderId}`)
  return r.data
}

const add = async (data) => {
  const r = await api.post("/order-items", data)
  return r.data
}

const getAll = async () => {
  const r = await api.get("/order-items")
  return r.data
}

export const orderItemService = { getByOrder, add, getAll }
