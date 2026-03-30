import { useDashboard } from "@/features/dashboard/hooks/useDashboard"
import { StatsCards, FinancialSummary } from "@/features/dashboard/components/StatsCards"
import { RecentBills } from "@/features/dashboard/components/RecentBills"
import { RecentServices } from "@/features/dashboard/components/RecentServices"
import { OverdueBills } from "@/features/dashboard/components/OverdueBills"
import { RevenueChart } from "@/features/dashboard/components/RevenueChart"
import { LayoutDashboard } from "lucide-react"

export function DashboardPage() {
  const { data: stats, isLoading } = useDashboard()

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-slate-600" />
          <p className="text-sm text-slate-500">Carregando dashboard...</p>
        </div>
      </div>
    )
  }

  const defaultStats = {
    totalClients: stats?.totalClients || 0,
    pendingBills: stats?.pendingBills || 0,
    paidThisMonth: stats?.paidThisMonth || 0,
    servicesThisMonth: stats?.servicesThisMonth || 0,
    totalRevenue: stats?.totalRevenue || 0,
    overdueAmount: stats?.overdueAmount || 0,
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-slate-100 p-2">
          <LayoutDashboard className="h-5 w-5 text-slate-600" strokeWidth={1.75} />
        </div>
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">Dashboard</h1>
          <p className="text-[13px] text-slate-500">
            Visao geral do sistema de gestao contabil
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsCards stats={defaultStats} />

      {/* Financial Summary */}
      <FinancialSummary
        totalRevenue={defaultStats.totalRevenue}
        overdueAmount={defaultStats.overdueAmount}
      />

      {/* Overdue Bills Alert */}
      <OverdueBills />

      {/* Revenue Chart */}
      <RevenueChart />

      {/* Recent Activity Grid */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <RecentBills />
        <RecentServices />
      </div>
    </div>
  )
}
