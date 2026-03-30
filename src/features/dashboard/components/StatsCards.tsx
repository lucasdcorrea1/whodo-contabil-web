import { Card } from "@/components/ui/card"
import { Users, FileText, CheckCircle, Wrench, TrendingUp, AlertCircle } from "lucide-react"
import { formatMoney } from "@/lib/utils"

interface Stats {
  totalClients: number
  pendingBills: number
  paidThisMonth: number
  servicesThisMonth: number
  totalRevenue?: number
  overdueAmount?: number
}

export function StatsCards({ stats }: { stats: Stats }) {
  const cards = [
    {
      icon: Users,
      label: "Clientes Ativos",
      value: stats.totalClients.toString(),
      status: "neutral" as const,
    },
    {
      icon: FileText,
      label: "Mensalidades Pendentes",
      value: stats.pendingBills.toString(),
      status: stats.pendingBills > 0 ? "attention" as const : "neutral" as const,
    },
    {
      icon: CheckCircle,
      label: "Pagas no Mes",
      value: stats.paidThisMonth.toString(),
      status: "positive" as const,
    },
    {
      icon: Wrench,
      label: "Servicos no Mes",
      value: stats.servicesThisMonth.toString(),
      status: "neutral" as const,
    },
  ]

  const statusStyles = {
    neutral: {
      iconBg: "bg-slate-100",
      iconColor: "text-slate-600",
      indicator: null,
    },
    positive: {
      iconBg: "bg-teal-50",
      iconColor: "text-teal-600",
      indicator: (
        <div className="flex items-center gap-1.5">
          <TrendingUp className="h-3.5 w-3.5 text-teal-600" />
          <span className="text-xs font-medium text-teal-700">Em dia</span>
        </div>
      ),
    },
    attention: {
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      indicator: (
        <div className="flex items-center gap-1.5">
          <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
          <span className="text-xs font-medium text-amber-700">Requer atencao</span>
        </div>
      ),
    },
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const style = statusStyles[card.status]
        return (
          <Card
            key={card.label}
            className="group border-slate-200/60 bg-white transition-all duration-200 hover:border-slate-300 hover:shadow-sm"
          >
            <div className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-1">
                  <p className="text-[13px] font-medium text-slate-500">
                    {card.label}
                  </p>
                  <p className="text-2xl font-semibold tracking-tight text-slate-900">
                    {card.value}
                  </p>
                </div>
                <div className={`rounded-lg p-2.5 ${style.iconBg}`}>
                  <card.icon className={`h-5 w-5 ${style.iconColor}`} strokeWidth={1.75} />
                </div>
              </div>

              {style.indicator && (
                <div className="mt-3 pt-3 border-t border-slate-100">
                  {style.indicator}
                </div>
              )}
            </div>
          </Card>
        )
      })}
    </div>
  )
}

// Componente para resumo financeiro
export function FinancialSummary({
  totalRevenue = 0,
  overdueAmount = 0
}: {
  totalRevenue?: number
  overdueAmount?: number
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Card className="border-slate-200/60 bg-white">
        <div className="p-5">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-teal-50 p-2.5">
              <TrendingUp className="h-5 w-5 text-teal-600" strokeWidth={1.75} />
            </div>
            <div className="space-y-0.5">
              <p className="text-[13px] font-medium text-slate-500">Receita do Mes</p>
              <p className="text-xl font-semibold text-slate-900">
                {formatMoney(totalRevenue)}
              </p>
            </div>
          </div>
        </div>
      </Card>

      <Card className={`border-slate-200/60 ${overdueAmount > 0 ? "bg-rose-50/40" : "bg-white"}`}>
        <div className="p-5">
          <div className="flex items-center gap-4">
            <div className={`rounded-lg p-2.5 ${overdueAmount > 0 ? "bg-rose-100" : "bg-slate-100"}`}>
              <AlertCircle
                className={`h-5 w-5 ${overdueAmount > 0 ? "text-rose-600" : "text-slate-500"}`}
                strokeWidth={1.75}
              />
            </div>
            <div className="space-y-0.5">
              <p className={`text-[13px] font-medium ${overdueAmount > 0 ? "text-rose-600" : "text-slate-500"}`}>
                Total em Atraso
              </p>
              <p className={`text-xl font-semibold ${overdueAmount > 0 ? "text-rose-700" : "text-slate-900"}`}>
                {formatMoney(overdueAmount)}
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
