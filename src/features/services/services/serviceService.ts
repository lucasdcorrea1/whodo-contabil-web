import { api } from "@/lib/api"
import { OccasionalService, PaginatedResponse } from "@/types/api.types"

export const serviceService = {
  list: async (params: { 
    page?: number
    limit?: number
    clientId?: string
    sector?: string
    startDate?: string
    endDate?: string
  }) => {
    const res = await api.get<PaginatedResponse<OccasionalService>>("/services", { params })
    return res.data
  },
  
  get: async (id: string) => {
    const res = await api.get<OccasionalService>("/services/" + id)
    return res.data
  },
  
  create: async (data: Partial<OccasionalService>) => {
    const res = await api.post<OccasionalService>("/services", data)
    return res.data
  },
  
  update: async (id: string, data: Partial<OccasionalService>) => {
    const res = await api.put<OccasionalService>("/services/" + id, data)
    return res.data
  },
  
  delete: async (id: string) => {
    await api.delete("/services/" + id)
  },
}
