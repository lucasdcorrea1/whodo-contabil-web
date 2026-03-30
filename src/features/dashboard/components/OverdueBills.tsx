import { useQuery } from "@tanstack/react-query"
import { billService } from "@/features/bills/services/billService"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { formatMoney, formatDate } from "@/lib/utils"
import { AlertTriangle, Clock, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { differenceInDays } from "date-fns"

export function OverdueBills() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard", "overdue-bills"],
    queryFn: () => billService.list({ status: "OVERDUE", limit: 10 }),
  })

  if (isLoading) {
    return (
      <Card className="border-rose-200/60 bg-rose-50/30">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-rose-100 p-1.5">
              <AlertTriangle className="h-4 w-4 text-rose-600" strokeWidth={1.75} />
            </div>
            <CardTitle className="text-base font-medium text-rose-800">
              Mensalidades em Atraso
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {[1, 2, 3].map((i) => (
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
  const totalOverdue = bills.reduce((acc, bill) => acc + bill.amounts.total, 0)

  if (bills.length === 0) {
    return (
      <Card className="border-teal-200/60 bg-teal-50/30">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-teal-100 p-1.5">
              <Clock className="h-4 w-4 text-teal-600" strokeWidth={1.75} />
            </div>
            <CardTitle className="text-base font-medium text-teal-800">
              Nenhuma Mensalidade em Atraso
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-teal-700">
            Todas as mensalidades estao em dia!
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-rose-200/60 bg-rose-50/30">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2.5">
          <div className="rounded-lg bg-rose-100 p-1.5">
            <AlertTriangle className="h-4 w-4 text-rose-600" strokeWidth={1.75} />
          </div>
          <CardTitle className="text-base font-medium text-rose-800">
            Mensalidades em Atraso
          </CardTitle>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold text-rose-700">{formatMoney(totalOverdue)}</p>
          <p className="text-xs text-rose-600">{bills.length} pendente{bills.length > 1 ? "s" : ""}</p>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-0.5 max-h-48 overflow-y-auto">
          {bills.map((bill) => {
            const daysOverdue = differenceInDays(new Date(), new Date(bill.dueDate))
            return (
              <div
                key={bill.id}
                className="flex items-center justify-between rounded-md bg-white/70 p-2.5 transition-colors hover:bg-white"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-800">
                    {bill.clientName || "Cliente"}
                  </p>
                  <p className="text-xs text-rose-600">
                    Venceu em {formatDate(bill.dueDate)}
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-semibold text-rose-700">
                    {formatMoney(bill.amounts.total)}
                  </span>
                  <span className="rounded bg-rose-200 px-1.5 py-0.5 text-[11px] font-semibold text-rose-800">
                    {daysOverdue}d
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
      <div className="border-t border-rose-200/60 p-3">
        <Link
          to="/bills?status=OVERDUE"
          className="flex items-center justify-center gap-1.5 text-sm font-medium text-rose-700 transition-colors hover:text-rose-900"
        >
          Ver todas em atraso <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </Card>
  )
}
