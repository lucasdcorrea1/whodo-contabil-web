import { MonthlyBill } from "@/types/api.types"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Send, CheckCircle, Eye } from "lucide-react"
import { formatMoney, formatDate, formatCompetence } from "@/lib/utils"

interface BillListProps {
  bills: MonthlyBill[]
  onView: (bill: MonthlyBill) => void
  onSend: (bill: MonthlyBill) => void
  onMarkPaid: (bill: MonthlyBill) => void
}

const statusLabels: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" | "success" | "warning" }> = {
  PENDING: { label: "Pendente", variant: "secondary" },
  SENT: { label: "Enviada", variant: "default" },
  PAID: { label: "Paga", variant: "success" },
  OVERDUE: { label: "Atrasada", variant: "destructive" },
  CANCELLED: { label: "Cancelada", variant: "outline" },
}

export function BillList({ bills, onView, onSend, onMarkPaid }: BillListProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Cliente</TableHead>
          <TableHead>Competencia</TableHead>
          <TableHead>Vencimento</TableHead>
          <TableHead className="text-right">Valor Total</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Enviada em</TableHead>
          <TableHead>Paga em</TableHead>
          <TableHead className="w-[120px]">Acoes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {bills.map((bill) => (
          <TableRow key={bill.id}>
            <TableCell className="font-medium">
              {bill.clientName || "-"}
            </TableCell>
            <TableCell>{formatCompetence(bill.competence)}</TableCell>
            <TableCell>{formatDate(bill.dueDate)}</TableCell>
            <TableCell className="text-right">{formatMoney(bill.amounts.total)}</TableCell>
            <TableCell>
              <Badge variant={statusLabels[bill.status]?.variant || "secondary"}>
                {statusLabels[bill.status]?.label || bill.status}
              </Badge>
            </TableCell>
            <TableCell>{bill.sentAt ? formatDate(bill.sentAt) : "-"}</TableCell>
            <TableCell>{bill.paidAt ? formatDate(bill.paidAt) : "-"}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => onView(bill)} title="Ver detalhes">
                  <Eye className="h-4 w-4" />
                </Button>
                {bill.status === "PENDING" && (
                  <Button variant="ghost" size="icon" onClick={() => onSend(bill)} title="Enviar">
                    <Send className="h-4 w-4" />
                  </Button>
                )}
                {(bill.status === "SENT" || bill.status === "OVERDUE") && (
                  <Button variant="ghost" size="icon" onClick={() => onMarkPaid(bill)} title="Marcar como paga">
                    <CheckCircle className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </TableCell>
          </TableRow>
        ))}
        {bills.length === 0 && (
          <TableRow>
            <TableCell colSpan={8} className="h-24 text-center">
              Nenhuma mensalidade encontrada.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}
