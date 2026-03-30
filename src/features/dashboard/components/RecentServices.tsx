import { useQuery } from "@tanstack/react-query"
import { serviceService } from "@/features/services/services/serviceService"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { formatMoney } from "@/lib/utils"
import { Wrench, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

const sectorConfig = {
  MASSON: { label: "Masson", color: "bg-slate-100 text-slate-700" },
  MS_GESTOR: { label: "MS Gestor", color: "bg-slate-800 text-white" },
}

function getServiceSummary(services: {
  dae: number
  das: number
  fgts: number
  inss: number
  nf: number
  diffRate: number
  darfIR: number
  other?: string
}) {
  const items: string[] = []
  if (services.dae > 0) items.push(`${services.dae} DAE`)
  if (services.das > 0) items.push(`${services.das} DAS`)
  if (services.fgts > 0) items.push(`${services.fgts} FGTS`)
  if (services.inss > 0) items.push(`${services.inss} INSS`)
  if (services.nf > 0) items.push(`${services.nf} NF`)
  if (services.diffRate > 0) items.push(`${services.diffRate} Dif. Aliq.`)
  if (services.darfIR > 0) items.push(`${services.darfIR} DARF IR`)
  if (services.other) items.push(services.other)
  return items.length > 0 ? items.join(", ") : "Servico"
}

export function RecentServices() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard", "recent-services"],
    queryFn: () => serviceService.list({ limit: 5 }),
  })

  if (isLoading) {
    return (
      <Card className="col-span-1 border-slate-200/60 bg-white">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base font-medium text-slate-800">Servicos Recentes</CardTitle>
          <Wrench className="h-4 w-4 text-slate-400" strokeWidth={1.75} />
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

  const services = data?.data || []

  return (
    <Card className="col-span-1 flex flex-col border-slate-200/60 bg-white">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium text-slate-800">Servicos Recentes</CardTitle>
        <Wrench className="h-4 w-4 text-slate-400" strokeWidth={1.75} />
      </CardHeader>
      <CardContent className="flex-1">
        {services.length === 0 ? (
          <div className="flex h-32 items-center justify-center text-slate-400">
            Nenhum servico encontrado
          </div>
        ) : (
          <div className="space-y-0.5">
            {services.map((service) => {
              const sector = sectorConfig[service.sector]
              return (
                <div
                  key={service.id}
                  className="flex items-center justify-between rounded-md p-2.5 transition-colors hover:bg-slate-50"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-700">
                      {service.clientName || "Cliente"}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {getServiceSummary(service.services)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-semibold text-slate-700">
                      {formatMoney(service.amount)}
                    </span>
                    <Badge className={`${sector.color} text-[11px] font-medium`}>
                      {sector.label}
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
          to="/services"
          className="flex items-center justify-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
        >
          Ver todos <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </Card>
  )
}
