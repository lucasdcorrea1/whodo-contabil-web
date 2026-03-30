import { useQuery } from "@tanstack/react-query"
import { api } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { formatMoney } from "@/lib/utils"
import { TrendingUp, TrendingDown } from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

interface MonthlyRevenue {
  month: string
  revenue: number
  paid: number
  pending: number
}

export function RevenueChart() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard", "revenue-chart"],
    queryFn: async () => {
      const res = await api.get<MonthlyRevenue[]>("/dashboard/revenue")
      return res.data
    },
  })

  if (isLoading) {
    return (
      <Card className="col-span-2">
        <CardHeader>
          <CardTitle className="text-base font-medium">Faturamento Mensal</CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-64 w-full" />
        </CardContent>
      </Card>
    )
  }

  const chartData = data || []
  const currentMonth = chartData.length > 0 ? chartData[chartData.length - 1] : null
  const previousMonth = chartData.length > 1 ? chartData[chartData.length - 2] : null

  const growthPercent = previousMonth && currentMonth && previousMonth.revenue > 0
    ? ((currentMonth.revenue - previousMonth.revenue) / previousMonth.revenue * 100).toFixed(1)
    : "0"
  const isPositiveGrowth = parseFloat(growthPercent) >= 0

  const totalRevenue = chartData.reduce((acc, m) => acc + m.revenue, 0)
  const totalPaid = chartData.reduce((acc, m) => acc + m.paid, 0)

  return (
    <Card className="col-span-2 border-slate-200/60 bg-white">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-base font-medium text-slate-800">Faturamento Mensal</CardTitle>
          <p className="text-[13px] text-slate-500">Ultimos 6 meses</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-xs text-slate-500">Total Periodo</p>
            <p className="text-base font-semibold text-slate-800">{formatMoney(totalRevenue)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Total Recebido</p>
            <p className="text-base font-semibold text-teal-700">{formatMoney(totalPaid)}</p>
          </div>
          <div className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium ${
            isPositiveGrowth ? "bg-teal-50 text-teal-700" : "bg-rose-50 text-rose-700"
          }`}>
            {isPositiveGrowth ? (
              <TrendingUp className="h-3.5 w-3.5" strokeWidth={2} />
            ) : (
              <TrendingDown className="h-3.5 w-3.5" strokeWidth={2} />
            )}
            {isPositiveGrowth ? "+" : ""}{growthPercent}%
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#64748b" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorPaid" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                tick={{ fill: '#64748b', fontSize: 12 }}
                width={45}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 shadow-lg">
                        <p className="text-sm font-medium text-slate-700">{label}</p>
                        <div className="mt-1.5 space-y-1">
                          <p className="flex items-center gap-2 text-sm">
                            <span className="h-2 w-2 rounded-full bg-slate-400"></span>
                            <span className="text-slate-500">Faturado:</span>
                            <span className="font-medium text-slate-700">{formatMoney(payload[0].value as number)}</span>
                          </p>
                          <p className="flex items-center gap-2 text-sm">
                            <span className="h-2 w-2 rounded-full bg-teal-500"></span>
                            <span className="text-slate-500">Recebido:</span>
                            <span className="font-medium text-teal-700">{formatMoney(payload[1].value as number)}</span>
                          </p>
                        </div>
                      </div>
                    )
                  }
                  return null
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#94a3b8"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
              <Area
                type="monotone"
                dataKey="paid"
                stroke="#0d9488"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorPaid)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-slate-400" />
            <span className="text-[13px] text-slate-500">Faturado</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-teal-500" />
            <span className="text-[13px] text-slate-500">Recebido</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
