import { useQuery } from "@tanstack/react-query"
import { billService } from "@/features/bills/services/billService"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { formatMoney, formatCompetence } from "@/lib/utils"
import { FileText, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

const statusConfig = {
  PENDING: { label: "Pendente", variant: "warning" as const },
  SENT: { label: "Enviada", variant: "default" as const },
  PAID: { label: "Paga", variant: "success" as const },
  OVERDUE: { label: "Vencida", variant: "destructive" as const },
  CANCELLED: { label: "Cancelada", variant: "secondary" as const },
}

export function RecentBills() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard", "recent-bills"],
    queryFn: () => billService.list({ limit: 5 }),
  })

  if (isLoading) {
    return (
      <Card className="col-span-1 border-slate-200/60 bg-white">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base font-medium text-slate-800">Mensalidades Recentes</CardTitle>
          <FileText className="h-4 w-4 text-slate-400" strokeWidth={1.75} />
        </CardHeader>
        <CardContent className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center justify-between py-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-5 w-16" />
            </div>
          ))}
        </CardContent>
      </Card>
    )
  }

  const bills = data?.data || []

  return (
    <Card className="col-span-1 flex flex-col border-slate-200/60 bg-white">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium text-slate-800">Mensalidades Recentes</CardTitle>
        <FileText className="h-4 w-4 text-slate-400" strokeWidth={1.75} />
      </CardHeader>
      <CardContent className="flex-1">
        {bills.length === 0 ? (
          <div className="flex h-32 items-center justify-center text-slate-400">
            Nenhuma mensalidade encontrada
          </div>
        ) : (
          <div className="space-y-0.5">
            {bills.map((bill) => {
              const status = statusConfig[bill.status]
              return (
                <div
                  key={bill.id}
                  className="flex items-center justify-between rounded-md p-2.5 transition-colors hover:bg-slate-50"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-700">
                      {bill.clientName || "Cliente"}
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatCompetence(bill.competence)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-semibold text-slate-700">
                      {formatMoney(bill.amounts.total)}
                    </span>
                    <Badge variant={status.variant} className="text-[11px] font-medium">
                      {status.label}
                    </Badge>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
      <div className="border-t border-slate-100 p-3">
        <Link
          to="/bills"
          className="flex items-center justify-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
        >
          Ver todas <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </Card>
  )
}
