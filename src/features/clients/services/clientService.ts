import { api } from "@/lib/api"
import { Client, PaginatedResponse } from "@/types/api.types"

export const clientService = {
  list: async (params: { page?: number; limit?: number; search?: string; taxRegime?: string }) => {
    const res = await api.get<PaginatedResponse<Client>>("/clients", { params })
    return res.data
  },
  
  get: async (id: string) => {
    const res = await api.get<Client>("/clients/" + id)
    return res.data
  },
  
  create: async (data: Partial<Client>) => {
    const res = await api.post<Client>("/clients", data)
    return res.data
  },
  
  update: async (id: string, data: Partial<Client>) => {
    const res = await api.put<Client>("/clients/" + id, data)
    return res.data
  },
  
  delete: async (id: string) => {
    await api.delete("/clients/" + id)
  },
}
