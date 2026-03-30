import { useQuery } from "@tanstack/react-query"
import { api } from "@/lib/api"

interface DashboardStats {
  totalClients: number
  pendingBills: number
  paidThisMonth: number
  servicesThisMonth: number
  totalRevenue: number
  overdueAmount: number
}

export function useDashboard() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: async () => {
      const res = await api.get<DashboardStats>("/dashboard/summary")
      return res.data
    },
  })
}
