import { api } from "@/lib/api"
import { MonthlyBill, PaginatedResponse } from "@/types/api.types"

export const billService = {
  list: async (params: { 
    page?: number
    limit?: number
    competence?: string
    status?: string
    clientId?: string 
  }) => {
    const res = await api.get<PaginatedResponse<MonthlyBill>>("/bills", { params })
    return res.data
  },
  
  get: async (id: string) => {
    const res = await api.get<MonthlyBill>("/bills/" + id)
    return res.data
  },
  
  generate: async (competence: string) => {
    const res = await api.post<{ generated: number }>("/bills/generate", { competence })
    return res.data
  },
  
  updateStatus: async (id: string, status: MonthlyBill["status"]) => {
    const res = await api.patch<MonthlyBill>("/bills/" + id + "/status", { status })
    return res.data
  },
  
  markAsPaid: async (id: string, paidAt: string) => {
    const res = await api.patch<MonthlyBill>("/bills/" + id + "/paid", { paidAt })
    return res.data
  },
  
  send: async (id: string) => {
    const res = await api.post<MonthlyBill>("/bills/" + id + "/send")
    return res.data
  },
}
