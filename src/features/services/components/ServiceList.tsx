import { OccasionalService } from "@/types/api.types"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2 } from "lucide-react"
import { formatMoney, formatDate } from "@/lib/utils"

interface ServiceListProps {
  services: OccasionalService[]
  onEdit: (service: OccasionalService) => void
  onDelete: (service: OccasionalService) => void
}

const sectorLabels: Record<string, string> = {
  MASSON: "Masson",
  MS_GESTOR: "MS Gestor",
}

export function ServiceList({ services, onEdit, onDelete }: ServiceListProps) {
  const getServicesSummary = (service: OccasionalService) => {
    const items = []
    if (service.services.dae > 0) items.push("DAE")
    if (service.services.das > 0) items.push("DAS")
    if (service.services.fgts > 0) items.push("FGTS")
    if (service.services.inss > 0) items.push("INSS")
    if (service.services.nf > 0) items.push("NF")
    if (service.services.diffRate > 0) items.push("Dif. Aliquota")
    if (service.services.darfIR > 0) items.push("DARF IR")
    if (service.services.other) items.push("Outros")
    return items.join(", ") || "-"
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Cliente</TableHead>
          <TableHead>Data</TableHead>
          <TableHead>Setor</TableHead>
          <TableHead>Servicos</TableHead>
          <TableHead className="text-right">Valor Total</TableHead>
          <TableHead className="w-[100px]">Acoes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {services.map((service) => (
          <TableRow key={service.id}>
            <TableCell className="font-medium">
              {service.clientName || "-"}
            </TableCell>
            <TableCell>{formatDate(service.serviceDate)}</TableCell>
            <TableCell>
              <Badge variant="secondary">{sectorLabels[service.sector] || service.sector}</Badge>
            </TableCell>
            <TableCell className="max-w-[200px] truncate" title={getServicesSummary(service)}>
              {getServicesSummary(service)}
            </TableCell>
            <TableCell className="text-right">{formatMoney(service.amount)}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => onEdit(service)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => onDelete(service)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
        {services.length === 0 && (
          <TableRow>
            <TableCell colSpan={6} className="h-24 text-center">
              Nenhum servico encontrado.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}
